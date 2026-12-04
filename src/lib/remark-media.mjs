/**
 * Media in plain Markdown — no code or imports needed:
 *
 *   ![Alt text](/images/news/photo.jpg "Optional caption")   → figure with caption
 *   ![Alt text](/videos/demo.mp4 "Optional caption")          → video player (.mp4 / .webm)
 *   https://www.youtube.com/watch?v=VIDEO_ID                  → embedded YouTube (on its own line)
 *   https://vimeo.com/123456789                               → embedded Vimeo   (on its own line)
 *
 * YouTube uses the privacy-enhanced youtube-nocookie.com domain.
 */
const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const VIDEO_FILE = /\.(mp4|webm|ogv|mov)(\?.*)?$/i;

function embedUrl(raw) {
  let u;
  try { u = new URL(raw); } catch { return null; }
  const host = u.hostname.replace(/^www\.|^m\./, '');
  let id;
  if (host === 'youtu.be') id = u.pathname.slice(1);
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    id = u.searchParams.get('v') ?? u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)/)?.[1];
  }
  if (id && /^[\w-]{6,}$/.test(id)) {
    const start = u.searchParams.get('t') ?? u.searchParams.get('start');
    return { src: `https://www.youtube-nocookie.com/embed/${id}${start ? `?start=${parseInt(start, 10)}` : ''}`, title: 'YouTube video' };
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const vid = u.pathname.match(/(\d{6,})/)?.[1];
    if (vid) return { src: `https://player.vimeo.com/video/${vid}`, title: 'Vimeo video' };
  }
  return null;
}

const figure = (inner, caption) =>
  `<figure class="media">${inner}${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;

export default function remarkMedia() {
  return (tree) => {
    const visit = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type !== 'paragraph' || !child.children) { visit(child); return child; }
        const kids = child.children.filter((k) => !(k.type === 'text' && !k.value.trim()));
        if (kids.length !== 1) return child;
        const only = kids[0];

        // ![alt](file.mp4 "caption") → <video>
        if (only.type === 'image' && VIDEO_FILE.test(only.url)) {
          const html = `<video controls preload="metadata" playsinline src="${esc(only.url)}" aria-label="${esc(only.alt || only.title || 'Video')}"></video>`;
          return { type: 'html', value: figure(html, only.title) };
        }
        // ![alt](image.jpg "caption") → <figure> with caption
        if (only.type === 'image' && only.title) {
          const html = `<img src="${esc(only.url)}" alt="${esc(only.alt)}" loading="lazy" decoding="async" />`;
          return { type: 'html', value: figure(html, only.title) };
        }
        // bare YouTube/Vimeo link on its own line → responsive embed
        const url = only.type === 'link' && only.children?.length === 1 && only.children[0].type === 'text' && only.children[0].value === only.url
          ? only.url
          : only.type === 'text' ? only.value.trim() : null;
        const embed = url && /^https?:\/\/\S+$/.test(url) ? embedUrl(url) : null;
        if (embed) {
          const html = `<div class="media-embed"><iframe src="${esc(embed.src)}" title="${embed.title}" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
          return { type: 'html', value: figure(html) };
        }
        return child;
      });
    };
    visit(tree);
  };
}
