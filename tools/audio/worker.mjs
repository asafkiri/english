export default {
  async fetch(request, env) {
    const key = new URL(request.url).pathname.slice(1);
    const headers = new Headers({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
      'Access-Control-Allow-Headers': 'Range, If-Range',
      'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Accept-Ranges, ETag',
      'X-Content-Type-Options': 'nosniff'
    });
    const empty = status => new Response(null, { status, headers });
    if (!/^audio\/[a-z0-9-]+\/[a-z0-9-]+\.[a-f0-9]{64}\.m4a$/.test(key)) return empty(404);
    if (request.method === 'OPTIONS') return empty(204);
    if (!['HEAD', 'GET'].includes(request.method)) return empty(405);
    const meta = await env.AUDIO.head(key);
    if (!meta) return empty(404);
    const size = meta.size;
    headers.set('Accept-Ranges', 'bytes');
    headers.set('ETag', meta.httpEtag);
    const raw = request.headers.get('Range');
    const tag = request.headers.get('If-Range');
    let range;
    if (raw && request.method === 'GET' && (!tag || tag === meta.httpEtag)) {
      const match = /^bytes=(\d*)-(\d*)$/i.exec(raw);
      const start = match && match[1] ? Number(match[1]) : Math.max(0, size - Number(match?.[2]));
      const end = match && match[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1;
      if (!match || start > end || !Number.isSafeInteger(start)) {
        headers.set('Content-Range', 'bytes */' + size);
        return empty(416);
      }
      range = { offset: start, length: end - start + 1 };
      headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
    }
    headers.set('Content-Type', 'audio/mp4');
    headers.set('Content-Length', String(range ? range.length : size));
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    if (request.method === 'HEAD') return empty(200);
    const obj = await env.AUDIO.get(key, range ? { range } : {});
    if (!obj) return new Response(null, {status: 404});
    return new Response(obj.body, { status: range ? 206 : 200, headers });
  }
};
