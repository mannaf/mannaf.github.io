// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkPlaceholders from './src/lib/remark-placeholders.mjs';
import remarkMedia from './src/lib/remark-media.mjs';

// User site (mannaf.github.io) is served from the domain root: no `base` needed.
export default defineConfig({
  site: 'https://mannaf.github.io',
  build: { format: 'directory' },
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/styleguide/') && !page.endsWith('/phd/') })],
  markdown: {
    // remark/rehype pipeline so LaTeX ($…$, $$…$$) renders with KaTeX in .md and .mdx
    processor: unified({ remarkPlugins: [remarkMath, remarkPlaceholders, remarkMedia], rehypePlugins: [rehypeKatex] }),
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
  vite: { plugins: [tailwindcss()] },
});
