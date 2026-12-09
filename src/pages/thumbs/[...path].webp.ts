/**
 * Small previews (720 px wide WebP) for photo grids, made automatically at build time from the photos in
 * public/images/gallery/, public/images/events/ and public/images/news/. Nothing to run or commit by hand.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { THUMB_DIRS, THUMB_WIDTH } from '@/lib/gallery';

const EXT = /\.(jpe?g|png|webp)$/i;
const walk = (dir: string): string[] =>
  existsSync(dir) ? readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : EXT.test(f) ? [p] : []; }) : [];

export const getStaticPaths = (() => {
  const seen = new Set<string>();
  return THUMB_DIRS.flatMap((d) => walk(`public${d}`)).flatMap((file) => {
    const path = file.replace(/^public\//, '').replace(EXT, '');
    if (seen.has(path)) return []; // x.jpg and x.png: the first one wins
    seen.add(path);
    return [{ params: { path }, props: { file } }];
  });
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const out = await sharp(readFileSync((props as { file: string }).file), { failOn: 'none' })
    .rotate()
    .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
    .webp({ quality: 74 })
    .toBuffer();
  return new Response(new Uint8Array(out), { headers: { 'Content-Type': 'image/webp' } });
};
