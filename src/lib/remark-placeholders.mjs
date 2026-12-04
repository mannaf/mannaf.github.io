/** Turns "[[PLACEHOLDER: …]]" in Markdown text into a highlighted <span class="placeholder">. */
const RE = /\[\[PLACEHOLDER:?\s*([^\]]*)\]\]/g;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export default function remarkPlaceholders() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.flatMap((child) => {
      if (child.type !== 'text' || !RE.test(child.value)) { walk(child); return [child]; }
      RE.lastIndex = 0;
      const out = []; let last = 0;
      for (const m of child.value.matchAll(RE)) {
        if (m.index > last) out.push({ type: 'text', value: child.value.slice(last, m.index) });
        out.push({ type: 'html', value: `<span class="placeholder" title="Placeholder — replace before publishing">${esc(m[1] || 'To be added')}</span>` });
        last = m.index + m[0].length;
      }
      if (last < child.value.length) out.push({ type: 'text', value: child.value.slice(last) });
      return out;
    });
  };
  return (tree) => walk(tree);
}
