"""Copy and verify recordings before Pages deployment. Never delete or replace objects."""

import base64
import hashlib
import os
import re
import time
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

import boto3
from botocore.config import Config
from botocore.exceptions import ClientError

ROOT = Path(__file__).resolve().parents[2]
BUCKET = "english-audio"
TYPE = "audio/mp4"


def check_range(origin, key, data):
    """Check an actual seek near EOF. Reading only the prefix can mask broken seeking."""
    start = max(0, len(data) - 64)
    end = len(data) - 1
    request = Request(f"{origin}/{quote(key)}", headers={
        "Range": f"bytes={start}-{end}", "Accept": "audio/mp4",
        "User-Agent": "EnglishStudyAudioCheck/1.0 (+https://github.com/asafkiri/english)",
    })
    for attempt in range(4):
        try:
            with urlopen(request, timeout=20) as response:
                if (response.status != 206
                        or response.headers.get("Content-Range") != f"bytes {start}-{end}/{len(data)}"
                        or response.headers.get_content_type() != TYPE
                        or response.read(65) != data[start:]):
                    raise ValueError(f"Invalid public range response for {key}")
                return
        except HTTPError as error:
            if error.code < 500 or attempt == 3:
                reason = re.search(rb"error code: [0-9]+", error.read(2048))
                detail = reason.group().decode() if reason else error.reason
                raise ValueError(f"Public audio {key} returned {error.code} ({detail})") from None
            time.sleep(2 ** attempt)
        except (URLError, TimeoutError):
            if attempt == 3:
                raise
            time.sleep(2 ** attempt)


def sync(client, path):
    if path.is_symlink() or not path.resolve().is_relative_to(ROOT / "audio"):
        raise ValueError(f"Not a source recording: {path}")
    data = path.read_bytes()
    if not data:
        raise ValueError(f"Empty recording: {path}")
    digest = hashlib.sha256(data).hexdigest()
    md5 = hashlib.md5(data, usedforsecurity=False)  # Single-part S3 transfer checksum
    key = path.relative_to(ROOT).with_suffix(f".{digest}.m4a").as_posix()
    obj = {"Bucket": BUCKET, "Key": key}
    created = False
    try:
        head = client.head_object(**obj)
    except ClientError as exc:
        if exc.response["ResponseMetadata"]["HTTPStatusCode"] != 404:
            raise
        client.put_object(
            **obj, Body=data, IfNoneMatch="*", ContentType=TYPE,
            ContentMD5=base64.b64encode(md5.digest()).decode("ascii"),
            CacheControl="public, max-age=31536000, immutable", Metadata={"sha256": digest},
        )
        created = True
        head = client.head_object(**obj)
    if (head["ContentLength"] != len(data)
            or head["ETag"].strip('"') != md5.hexdigest()
            or head["Metadata"].get("sha256") != digest
            or head["ContentType"] != TYPE):
        raise ValueError(f"R2 object mismatch: {key}")
    if created or os.environ.get("VERIFY_ALL_AUDIO") == "1":
        with closing(client.get_object(**obj)["Body"]) as stream:
            check = hashlib.sha256()
            for chunk in iter(lambda: stream.read(1024 * 1024), b""):
                check.update(chunk)
            if check.hexdigest() != digest:
                raise ValueError(f"R2 readback mismatch: {key}")
    if created:
        print(f"Uploaded and verified {key}", flush=True)
    return created, key, path


def main():
    endpoint = os.environ["R2_ENDPOINT"].rstrip("/")
    if not re.fullmatch(r"https://[0-9a-f]{32}(?:\.(?:eu|fedramp))?\.r2\.cloudflarestorage\.com", endpoint):
        raise ValueError("Expected an R2 S3 endpoint without a bucket name")
    origin = os.environ.get("AUDIO_ORIGIN", "").rstrip("/")
    if origin and not re.fullmatch(r"https://[a-zA-Z0-9.-]+", origin):
        raise ValueError("AUDIO_ORIGIN must be an HTTPS origin without a path")
    sources = sorted((ROOT / "audio").rglob("*.m4a"))
    if not sources:
        raise ValueError("No recordings found")
    client = boto3.client(
        "s3", endpoint_url=endpoint, region_name="auto",
        config=Config(
            s3={"addressing_style": "path"}, signature_version="s3v4",
            request_checksum_calculation="when_required",
            response_checksum_validation="when_required",
            retries={"mode": "standard", "total_max_attempts": 5},
        ),
    )
    with ThreadPoolExecutor(max_workers=4) as pool:
        records = list(pool.map(lambda path: sync(client, path), sources))
        uploaded = sum(record[0] for record in records)
        print(f"Verified {len(records)} R2 copies; checking playback", flush=True)
        if origin:
            # Check delivery independently, after every backup is safe in R2.
            def probe(record):
                _, key, path = record
                check_range(origin, key, path.read_bytes())
            list(pool.map(probe, records))
    print(f"R2 verified: {len(sources)}, new: {uploaded}, public seeks: {len(sources) if origin else 0}")


if __name__ == "__main__":
    main()
