// Shrinks and recompresses images in public/images before you commit them.
// Usage: npm run images            (all folders)
//        npm run images -- news     (only public/images/news)
// - Photos wider than 1600 px are resized to 1600 px (JPEG/WebP quality 82).
// - Profile photo: also creates -360 and -720 versions (.jpg + .webp) for sharp, fast loading.
// Originals are replaced only if the new file is smaller.
import sharp from 'sharp';
import { readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = join('public/images', process.argv[2] ?? '');
const SKIP = ['og', 'logo'];
let saved = 0, count = 0;

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  if (statSync(p).isDirectory()) return SKIP.includes(f) ? [] : walk(p);
  return /\.(jpe?g|png|webp)$/i.test(f) && !/-(360|720)\.(jpg|webp)$/.test(f) ? [p] : [];
});

for (const file of walk(root)) {
  const input = readFileSync(file);
  const ext = extname(file).toLowerCase();
  const img = sharp(input, { failOn: 'none' }).rotate();
  const { width = 0 } = await img.metadata();
  let pipeline = width > 1600 ? img.resize({ width: 1600 }) : img;
  pipeline = ext === '.png' ? pipeline.png({ compressionLevel: 9, palette: true }) : ext === '.webp' ? pipeline.webp({ quality: 82 }) : pipeline.jpeg({ quality: 82, mozjpeg: true });
  const out = await pipeline.toBuffer();
  if (out.length < input.length) { writeFileSync(file, out); saved += input.length - out.length; count++; console.log(`✓ ${file}: ${(input.length / 1024) | 0} KB → ${(out.length / 1024) | 0} KB`); }

  const base = file.replace(/\.(jpe?g|png|webp)$/i, '');
  const hasJpgSibling = ext === '.webp' && ['.jpg', '.jpeg'].some((e) => { try { return statSync(base + e).isFile(); } catch { return false; } });
  if (file.includes('/profile/') && !hasJpgSibling) {
    for (const w of [360, 720]) {
      const r = sharp(input).rotate().resize({ width: w, height: Math.round((w * 4) / 3), fit: 'cover', position: 'attention' });
      writeFileSync(`${base}-${w}.jpg`, await r.clone().jpeg({ quality: 82, mozjpeg: true }).toBuffer());
      writeFileSync(`${base}-${w}.webp`, await r.clone().webp({ quality: 80 }).toBuffer());
    }
    console.log(`✓ ${file}: created -360 and -720 versions`);
  }
}
console.log(count ? `Done: ${count} image(s) optimised, ${(saved / 1024) | 0} KB saved.` : 'Done: images are already optimised.');
