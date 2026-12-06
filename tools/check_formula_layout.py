"""Browser regression check. Run with Python Playwright and Chromium against
a local server, e.g. python tools/check_formula_layout.py http://localhost:8000/
"""
import os
import sys

from playwright.sync_api import sync_playwright


# Compare the visible equation with the same math given unrestricted room.
# Keep the same font size even when container queries resize mobile formulas.
CHECK = """row => {
  const line = row.querySelector('.formula-trigger');
  const math = line.querySelector('.katex-html');
  const rect = e => e.getBoundingClientRect();
  const button = rect(row.querySelector('.formula-open'));
  const box = rect(line);
  const ink = rect(math);
  if (!ink.width || button.right > ink.left || ink.left < box.left - 1 ||
      ink.right > box.left + line.scrollWidth + 1) return 'overlap or clipping';

  const copy = line.cloneNode(true);
  copy.classList.remove('formula-trigger');
  copy.style.cssText = 'position:absolute;visibility:hidden;width:1400px;left:0';
  copy.querySelector('.katex').style.fontSize = getComputedStyle(line.querySelector('.katex')).fontSize;
  row.after(copy);
  const shape = root => {
    const start = rect(root.querySelector('.base')).left;
    return [...root.querySelectorAll('.base,.frac-line,.msupsub,.mrel,.vlist-t')]
      .flatMap(e => [rect(e).left - start, rect(e).width]);
  };
  const actual = shape(math), expected = shape(copy);
  copy.remove();
  if (actual.some((x,i) => Math.abs(x - expected[i]) > 2)) return 'distorted equation';
  return '';
}"""


def check(page, url):
    page.goto(url, wait_until="domcontentloaded")
    rows = page.locator(".formula-row")
    rows.first.wait_for(state="attached")
    page.eval_on_selector_all(".bank-answer, .worked-part, .worked-check",
                              "items => items.forEach(e => e.open = true)")
    for width in (1280, 768, 390, 320):
        page.set_viewport_size({"width": width, "height": 900})
        page.evaluate("document.body.offsetWidth; document.fonts.ready.then(() => true)")
        for i, row in enumerate(rows.all()):
            error = row.evaluate(CHECK)
            if error:
                raise AssertionError(f"{url} at {width}px, equation {i + 1}: {error}")
    print(f"Checked {rows.count()} equations at four widths in {url}")


if __name__ == "__main__":
    base = sys.argv[1].rstrip("/") + "/"
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
        page = browser.new_page()
        for variant in ("spring-b", "spring-b-reform"):
            path = f"exams/2025/{variant}/4"
            check(page, base + "#/" + path)
            check(page, base + path + "/")
        browser.close()
