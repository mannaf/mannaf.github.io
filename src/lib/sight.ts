/**
 * Sight-angle (sector) model — TypeScript port of Md. Abde Mannaf's MATLAB script
 * "Sight-angle (sector) check for points inside a box".
 *
 * A point is "seen" when BOTH conditions are true:
 *   1) distance from observer <= RADIUS                   (inside the circle)
 *   2) its bearing lies within heading ± SIGHT_ANGLE/2     (inside the arc)
 * Angles in degrees, 0 = +x axis (east), counter-clockwise positive, 0–360.
 * Handles headings in 0–180 and 180–360, arcs crossing 0/360, sight angle > 180.
 *
 * Pure functions only (no DOM), so the same code drives the logo, the animation and the tests
 * (scripts/test-sight.mjs reproduces the MATLAB selfTest()).
 */

/** Map any angle to [0, 360)  — MATLAB: mod(a, 360) (JS % keeps the sign, so normalise). */
export const wrap360 = (a: number): number => ((a % 360) + 360) % 360;

/** Signed smallest difference (a − b) in [−180, 180). Handles 0/360 wrap. MATLAB: mod(a - b + 180, 360) - 180 */
export const angleDiff = (a: number, b: number): number => wrap360(a - b + 180) - 180;

const D2R = Math.PI / 180;
export const cosd = (d: number) => Math.cos(d * D2R);
export const sind = (d: number) => Math.sin(d * D2R);
/** MATLAB atan2d */
export const atan2d = (y: number, x: number) => Math.atan2(y, x) / D2R;

export interface SectorResult { inCircle: boolean; inSector: boolean; bearing: number; dist: number }

/** MATLAB pointsInSector(px, py, cx, cy, R, heading, fov) for one point. */
export function pointInSector(px: number, py: number, cx: number, cy: number, R: number, heading: number, fov: number): SectorResult {
  const dx = px - cx, dy = py - cy;
  const dist = Math.hypot(dx, dy);
  const bearing = wrap360(atan2d(dy, dx));
  const inCircle = dist <= R;
  let inArc = fov >= 360 ? true : Math.abs(angleDiff(bearing, heading)) <= fov / 2;
  inArc = inArc || dist === 0; // point exactly at the observer
  return { inCircle, inSector: inCircle && inArc, bearing, dist };
}

/** Vectorised form, like the MATLAB function on arrays px, py. */
export const pointsInSector = (px: number[], py: number[], cx: number, cy: number, R: number, heading: number, fov: number) =>
  px.map((x, i) => pointInSector(x, py[i]!, cx, cy, R, heading, fov));

/** Alternative form: arc from startA to endA, swept counter-clockwise (works across 0/360, e.g. 300 → 60). */
export function inArcStartEnd(bearing: number, startA: number, endA: number): boolean {
  startA = wrap360(startA); endA = wrap360(endA);
  const sweep = wrap360(endA - startA);
  return sweep === 0 ? true : wrap360(bearing - startA) <= sweep; // start == end → full circle
}

/** Seeded random numbers (mulberry32) — the web equivalent of MATLAB rng(SEED); sequences differ from MATLAB's generator. */
export function rng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** MATLAB randomPoints(n, B) with B = [xmin ymin xmax ymax]. */
export function randomPoints(n: number, B: [number, number, number, number], rand: () => number = Math.random) {
  const x: number[] = [], y: number[] = [];
  for (let i = 0; i < n; i++) { x.push(B[0] + (B[2] - B[0]) * rand()); y.push(B[1] + (B[3] - B[1]) * rand()); }
  return { x, y };
}

/** Points of the sector outline (centre → arc → centre), as in the MATLAB patch(). */
export function sectorPath(cx: number, cy: number, R: number, heading: number, fov: number, steps = 64) {
  const [t1, t2] = fov >= 360 ? [0, 360] : [heading - fov / 2, heading + fov / 2];
  const pts: [number, number][] = [[cx, cy]];
  for (let i = 0; i <= steps; i++) { const t = t1 + ((t2 - t1) * i) / steps; pts.push([cx + R * cosd(t), cy + R * sind(t)]); }
  pts.push([cx, cy]);
  return pts;
}

/** The USER INPUTS block of the MATLAB script (defaults used on the website). */
export const DEFAULTS = {
  BOX: [-100, -100, 100, 100] as [number, number, number, number],
  N_POINTS: 40,
  CENTER: [-50, 50] as [number, number],
  RADIUS: 30,
  SIGHT_ANGLE: 100,
  START_HEADING: 90,
  STEP: 5,
  DIRECTION: 1 as 1 | -1,
  PAUSE_S: 0.15,
  SEED: 1,
};
