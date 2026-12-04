import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '@/lib/site';

export async function GET(context: APIContext) {
  const news = (await getCollection('news', ({ data }) => !data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: `${SITE.title} — News`,
    description: SITE.description,
    site: context.site!,
    items: news.map((n) => ({ title: n.data.title, pubDate: n.data.date, description: n.data.summary, link: `/news/${n.id}/` })),
  });
}
