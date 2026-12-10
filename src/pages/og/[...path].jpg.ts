/** Builds one 1200×630 JPEG share image per page (see src/lib/og.ts). No external service. */
import type { APIRoute, GetStaticPaths } from 'astro';
import { readFileSync } from 'node:fs';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { ogPages, ogFile, type OgPage } from '@/lib/og';

const font = (pkg: string, file: string) => readFileSync(`node_modules/@fontsource/${pkg}/files/${file}`);
const fonts = [
  { name: 'Newsreader', data: font('newsreader', 'newsreader-latin-500-normal.woff'), weight: 500 as const, style: 'normal' as const },
  { name: 'Inter', data: font('inter', 'inter-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
  { name: 'Inter', data: font('inter', 'inter-latin-600-normal.woff'), weight: 600 as const, style: 'normal' as const },
];
const TONE = {
  teal: ['#0a6a65', '#dcf7f3'], indigo: ['#454ead', '#eaefff'], coral: ['#993919', '#ffeae3'], amber: ['#7e5104', '#ffedd7'],
  green: ['#1d6d3c', '#e3f6e7'], rose: ['#96325c', '#ffe9f0'], sky: ['#016390', '#e0f3ff'],
} as const;
const STRIPE = ['#0a6a65', '#454ead', '#993919', '#7e5104', '#1d6d3c', '#96325c', '#016390'];
const photo = `data:image/jpeg;base64,${readFileSync('public/images/profile/mannaf.jpg').toString('base64')}`;

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string | false | undefined)[]): Node =>
  ({ type, props: { style: { display: 'flex', ...style }, children: children.filter((c) => c !== false && c !== undefined) } });

function wave(color: string, W = 700) {
  const base = 46, pts: string[] = [];
  for (let x = 0; x <= W; x += 6) { const s = 1 / Math.cosh(0.035 * (x - 120)); pts.push(`${x},${(base - 38 * s * s).toFixed(1)}`); }
  return { type: 'svg', props: { width: W, height: 50, viewBox: `0 0 ${W} 50`, children: [
    { type: 'line', props: { x1: 0, y1: base, x2: W, y2: base, stroke: '#d9d4ca', 'stroke-width': 2 } },
    { type: 'polyline', props: { points: pts.join(' '), fill: 'none', stroke: color, 'stroke-width': 4, 'stroke-linecap': 'round' } },
  ] } };
}

function card(p: OgPage): Node {
  const [strong, soft] = TONE[p.tone];
  const size = p.title.length > 110 ? 44 : p.title.length > 70 ? 52 : p.title.length > 34 ? 62 : 84;
  return h('div', { width: 1200, height: 630, flexDirection: 'column', backgroundColor: '#faf8f4', backgroundImage: `linear-gradient(160deg, ${soft} 0%, #faf8f4 55%)`, fontFamily: 'Inter' },
    h('div', { width: 1200, height: 12 }, ...STRIPE.map((c) => h('div', { flex: 1, height: 12, backgroundColor: c }))),
    h('div', { flex: 1, padding: '56px 72px 48px', justifyContent: 'space-between' },
      h('div', { flexDirection: 'column', justifyContent: 'space-between', width: p.photo ? 760 : 1056 },
        h('div', { flexDirection: 'column' },
          h('div', { alignItems: 'center', fontSize: 24, fontWeight: 600, color: strong, letterSpacing: 2, textTransform: 'uppercase' },
            h('div', { width: 16, height: 16, borderRadius: 8, backgroundColor: strong, marginRight: 14 }), p.eyebrow.slice(0, 70)),
          h('div', { marginTop: 26, fontFamily: 'Newsreader', fontSize: size, lineHeight: 1.12, color: '#1b1f24' }, p.title),
          p.subtitle && h('div', { marginTop: 20, fontSize: 28, color: '#5b6470' }, p.subtitle)),
        h('div', { flexDirection: 'column' },
          wave(strong, p.photo ? 760 : 1056) as unknown as Node,
          h('div', { marginTop: 14, justifyContent: 'space-between', alignItems: 'center', fontSize: 24, color: '#5b6470' },
            h('div', { fontFamily: 'Newsreader', fontSize: 30, color: '#1b1f24' }, 'Md. Abde Mannaf'),
            h('div', { color: strong, fontWeight: 600 }, 'mannaf.github.io')))),
      p.photo && h('div', { width: 300, height: 400, borderRadius: 12, overflow: 'hidden', border: `6px solid ${soft}`, alignSelf: 'center' },
        { type: 'img', props: { src: photo, width: 300, height: 400, style: { objectFit: 'cover' } } } as Node)));
}

export const getStaticPaths = (async () =>
  (await ogPages()).map((p) => ({ params: { path: ogFile(p.path).replace(/^\/og\/|\.jpg$/g, '') }, props: { page: p } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const svg = await satori(card((props as { page: OgPage }).page) as never, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  const jpg = await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toBuffer(); // ~5x smaller than PNG
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
