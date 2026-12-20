// Static pages embed native MathML and the original TeX. Restore the app's
// KaTeX layout when JavaScript loads, leaving native math intact on failure.
if (globalThis.katex) {
  for (const math of document.querySelectorAll('span.katex > math')) {
    const source = math.querySelector('annotation[encoding="application/x-tex"]');
    if (!source) continue;
    const host = document.createElement('span');
    try {
      host.innerHTML = katex.renderToString(source.textContent, {
        displayMode: math.getAttribute('display') === 'block',
        throwOnError: true, strict: 'ignore', trust: false
      });
      math.parentNode.replaceWith(...host.childNodes);
    } catch { /* Preserve the original MathML. */ }
  }
}
