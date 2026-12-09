// Port of the MATLAB selfTest() — verifies src/lib/sight.ts gives the same answers as the original script.
// Run: npm test   (also runs in GitHub Actions before every deployment)
import assert from 'node:assert/strict';
import { pointInSector, inArcStartEnd, wrap360, angleDiff, cosd, sind } from '../src/lib/sight.ts';

// [point bearing, heading, sight angle, expected]
const cases = [
  [45, 45, 60, 1],   // 0-180 region
  [100, 45, 60, 0],
  [200, 225, 90, 1], // 180-360 region
  [300, 225, 90, 0],
  [5, 350, 40, 1],   // arc crosses 0/360 (330 -> 10)
  [355, 10, 40, 1],
  [20, 350, 40, 0],
  [140, 0, 300, 1],  // sight angle > 180 (arc 210 -> 150)
  [180, 0, 300, 0],
  [123, 77, 360, 1], // full circle
];
cases.forEach(([b, heading, fov, expected], i) => {
  const { inSector } = pointInSector(5 * cosd(b), 5 * sind(b), 0, 0, 10, heading, fov);
  assert.equal(inSector, Boolean(expected), `Self-test failed at case ${i + 1}`);
});
assert.equal(pointInSector(15 * cosd(45), 15 * sind(45), 0, 0, 10, 45, 60).inSector, false, 'Self-test failed: radius check');
assert.ok(inArcStartEnd(10, 300, 60) && !inArcStartEnd(100, 300, 60), 'Self-test failed: start/end arc');
// extra checks for the JavaScript port (MATLAB mod vs JS %)
assert.equal(wrap360(-30), 330); assert.equal(wrap360(725), 5); assert.equal(angleDiff(10, 350), 20); assert.equal(angleDiff(350, 10), -20);
assert.equal(pointInSector(0, 0, 0, 0, 10, 90, 1).inSector, true, 'point exactly at the observer');
console.log('Self-test passed. (12 MATLAB cases + 5 port checks)');
