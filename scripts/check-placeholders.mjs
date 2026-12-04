// Fails if any non-draft content file still contains "[[PLACEHOLDER".
// Run: npm run check:placeholders  (also runs in GitHub Actions before deploy)
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const roots = ['src/content'];
const hits = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(md|mdx|ya?ml|json)$/.test(name) && !name.startsWith('_')) {
      const text = readFileSync(p, 'utf8');
      if (/^draft:\s*true\s*$/m.test(text)) continue;
      text.split('\n').forEach((line, i) => line.includes('[[PLACEHOLDER') && hits.push(`${p}:${i + 1}  ${line.trim()}`));
    }
  }
};
roots.forEach(walk);
if (hits.length) {
  // ALLOW_PLACEHOLDERS=true (set in .github/workflows/deploy.yml) publishes anyway, with a warning.
  if (process.env.ALLOW_PLACEHOLDERS === 'true') {
    console.warn(`⚠ ${hits.length} placeholder(s) will be published (ALLOW_PLACEHOLDERS=true):\n` + hits.join('\n'));
    process.exit(0);
  }
  console.error(`✗ ${hits.length} unverified placeholder(s) in published content:\n` + hits.join('\n'));
  process.exit(1);
}
console.log('✓ No placeholders in published content');
