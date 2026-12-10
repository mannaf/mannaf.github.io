// Generates logo files and the research figure from the sight-angle model.
// Run: npm run sight-assets   (re-run after changing src/lib/lab-mark.ts or src/lib/sight.ts)
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { labMarkSvg } from '../src/lib/lab-mark.ts';
import { DEFAULTS as D, pointsInSector, randomPoints, rng, sectorPath, cosd, sind } from '../src/lib/sight.ts';

// 1) Logo mark: SVG + PNG (for slides, documents, social profiles)
const mark = labMarkSvg({ size: 512, title: 'Mannaf Lab' });
writeFileSync('public/images/logo/mannaf-lab-mark.svg', mark);
await sharp(Buffer.from(mark)).resize(512, 512).png().toFile('public/images/logo/mannaf-lab-mark.png');

// 2) Research figure: one frame of the MATLAB animation (default inputs)
const W = 1600, H = 900, S = 3.6, ox = 1060, oy = 450; // model box [-100,100]² → right side of the canvas
const X = (x) => ox + x * S, Y = (y) => oy - y * S;
const { x: px, y: py } = randomPoints(D.N_POINTS, D.BOX, rng(D.SEED));
const [cx, cy] = D.CENTER;
// Pick the animation frame (heading = START_HEADING + k·STEP) where the observer sees the most points
let heading = D.START_HEADING, best = -1;
for (let k = 0; k < 360 / D.STEP; k++) {
  const h = (D.START_HEADING + D.DIRECTION * D.STEP * k) % 360;
  const n = pointsInSector(px, py, cx, cy, D.RADIUS, h, D.SIGHT_ANGLE).filter((r) => r.inSector).length;
  if (n > best) { best = n; heading = h; }
}
const res = pointsInSector(px, py, cx, cy, D.RADIUS, heading, D.SIGHT_ANGLE);
const wedge = sectorPath(cx, cy, D.RADIUS, heading, D.SIGHT_ANGLE, 96).map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ');
const dot = (r, i) => {
  const [fill, rad] = r.inSector ? ['#0a6a65', 11] : r.inCircle ? ['#d97706', 10] : ['#c9c4ba', 8];
  return `<circle cx="${X(px[i]).toFixed(1)}" cy="${Y(py[i]).toFixed(1)}" r="${rad}" fill="${fill}" stroke="#1b1f24" stroke-width="2"/>`;
};
const seen = res.filter((r) => r.inSector).length;
const ax = X(cx + D.RADIUS * cosd(heading)), ay = Y(cy + D.RADIUS * sind(heading));
const fig = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="#faf8f4"/>
<rect x="${X(-100)}" y="${Y(100)}" width="${200 * S}" height="${200 * S}" fill="#ffffff" stroke="#1b1f24" stroke-width="3"/>
<circle cx="${X(cx)}" cy="${Y(cy)}" r="${D.RADIUS * S}" fill="none" stroke="#8a8f98" stroke-width="2.5" stroke-dasharray="10 8"/>
<polygon points="${wedge}" fill="#454ead" fill-opacity="0.22"/>
<line x1="${X(cx)}" y1="${Y(cy)}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#454ead" stroke-width="5" stroke-linecap="round"/>
${res.map(dot).join('\n')}
<polygon points="${X(cx)},${Y(cy) - 16} ${X(cx) - 14},${Y(cy) + 12} ${X(cx) + 14},${Y(cy) + 12}" fill="#993919"/>
<g font-family="Georgia, serif" fill="#1b1f24">
  <text x="90" y="200" font-size="58">Sight-angle model</text>
  <text x="90" y="262" font-size="30" fill="#5b6470" font-family="Helvetica, Arial, sans-serif">Which agents can an observer see?</text>
</g>
<g font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#1b1f24">
  <text x="90" y="360">Radius R = ${D.RADIUS} · sight angle = ${D.SIGHT_ANGLE}°</text>
  <text x="90" y="410">Heading = ${heading}° · points seen: ${seen}/${D.N_POINTS}</text>
  <circle cx="104" cy="500" r="11" fill="#0a6a65" stroke="#1b1f24" stroke-width="2"/><text x="132" y="510">Inside sight sector</text>
  <circle cx="104" cy="556" r="10" fill="#d97706" stroke="#1b1f24" stroke-width="2"/><text x="132" y="566">In circle, outside arc</text>
  <circle cx="104" cy="612" r="8" fill="#c9c4ba" stroke="#1b1f24" stroke-width="2"/><text x="132" y="622">Outside circle</text>
  <polygon points="104,652 90,678 118,678" fill="#993919"/><text x="132" y="676">Observer</text>
</g>
</svg>`;
await sharp(Buffer.from(fig)).png({ compressionLevel: 9 }).toFile('public/images/research/sight-sector-model.png');
console.log(`✓ Logo: public/images/logo/mannaf-lab-mark.svg/.png\n✓ Figure: public/images/research/sight-sector-model.png (points seen ${seen}/${D.N_POINTS})`);
