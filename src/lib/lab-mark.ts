/**
 * Mannaf Lab mark — drawn by the sight-angle model (src/lib/sight.ts).
 * An observer (triangle) looks along HEADING with a SIGHT-degree field of view and radius R.
 * Each dot is coloured by pointInSector(): seen (inside the sector), in the circle but outside the arc, or outside.
 * Used by the LabMark component and by scripts/make-sight-assets.mjs (SVG/PNG files).
 */
import { pointInSector, sectorPath, cosd, sind } from './sight.ts';

const C = { x: 10.5, y: 29.5 }; // observer, in a 40×40 tile (SVG y points down)
const HEADING = 42, SIGHT = 100, R = 23;
// Points in model space (relative to the observer, y up)
const POINTS: [number, number][] = [[13, 12.5], [19.5, 4.5], [4.5, 18.5], [-7.5, 11], [21, -5.5], [25.5, 22]];

export function labMarkSvg({ tile = '#1c2141', size = 40, title }: { tile?: string; size?: number; title?: string } = {}) {
  const toSvg = ([x, y]: [number, number]) => `${(C.x + x).toFixed(2)},${(C.y - y).toFixed(2)}`;
  const wedge = sectorPath(0, 0, R, HEADING, SIGHT, 48).map(toSvg).join(' ');
  const dots = POINTS.map(([x, y]) => {
    const r = pointInSector(x, y, 0, 0, R, HEADING, SIGHT);
    const [cx, cy] = toSvg([x, y]).split(',');
    return r.inSector
      ? `<circle cx="${cx}" cy="${cy}" r="2.2" fill="#ffffff"/>`
      : r.inCircle
        ? `<circle cx="${cx}" cy="${cy}" r="1.9" fill="#f0bd7d"/>`
        : `<circle cx="${cx}" cy="${cy}" r="1.7" fill="#ffffff" fill-opacity="0.38"/>`;
  }).join('');
  // observer: triangle pointing along the heading
  const tri = [[5.2, 0], [-2.6, 2.9], [-1.2, 0], [-2.6, -2.9]].map(([a, b]) => {
    const x = a * cosd(HEADING) - b * sind(HEADING), y = a * sind(HEADING) + b * cosd(HEADING);
    return toSvg([x, y]);
  }).join(' ');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="${size}" height="${size}"${title ? ` role="img" aria-label="${title}"` : ' aria-hidden="true"'}>`
    + (title ? `<title>${title}</title>` : '')
    + `<defs><clipPath id="mlt"><rect width="40" height="40" rx="9"/></clipPath></defs>`
    + `<rect width="40" height="40" rx="9" fill="${tile}"/>`
    + `<g clip-path="url(#mlt)">`
    + `<circle cx="${C.x}" cy="${C.y}" r="${R}" fill="none" stroke="#88d9d1" stroke-opacity="0.45" stroke-width="0.8" stroke-dasharray="1.6 1.6"/>`
    + `<polygon points="${wedge}" fill="#88d9d1" fill-opacity="0.3" stroke="#88d9d1" stroke-opacity="0.9" stroke-width="0.8" stroke-linejoin="round"/>`
    + dots
    + `<polygon points="${tri}" fill="#ffae93" stroke="#1c2141" stroke-width="0.9" stroke-linejoin="round"/>`
    + `</g><rect x="0.4" y="0.4" width="39.2" height="39.2" rx="8.6" fill="none" stroke="#ffffff" stroke-opacity="0.14" stroke-width="0.8"/></svg>`;
}
