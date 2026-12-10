/**
 * Gallery / Lab life: gathers permitted photos from events and from albums in src/content/gallery/,
 * groups them into albums (one per event or album file) and works out thumbnails.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { existsSync } from 'node:fs';
import { GALLERY } from '@/data/lab';
import { isPublished } from '@/lib/format';
import { TYPE_LABEL } from '@/lib/events';
import { stripPlaceholders } from '@/lib/text';

export type Photo = { src: string; alt: string; caption?: string; credit?: string; thumb: string };
export type Album = {
  key: string; title: string; date: Date; year: number;
  category: string; categoryLabel: string;
  href?: string; // event page, when the album belongs to an event
  eventType?: string;
  summary?: string; photos: Photo[];
};

export const CATEGORY_LABEL: Record<CollectionEntry<'gallery'>['data']['category'], string> = {
  'lab-life': 'Lab life', event: 'Events', visit: 'Visits', award: 'Awards',
  conference: 'Conferences', teaching: 'Teaching', celebration: 'Celebrations', other: 'Other',
};

/** Folders whose photos get an automatic small preview (see src/pages/thumbs/). */
export const THUMB_DIRS = ['/images/gallery/', '/images/events/', '/images/news/'];
const THUMB_EXT = /\.(jpe?g|png|webp)$/i;
export const THUMB_WIDTH = 720;
/** Small preview for grid views; falls back to the original for links or photos kept elsewhere. */
export const thumbFor = (src: string) =>
  THUMB_DIRS.some((d) => src.startsWith(d)) && THUMB_EXT.test(src) && existsSync(`public${src}`)
    ? `/thumbs${src.replace(THUMB_EXT, '')}.webp`
    : src;

type RawPhoto = { src: string; alt: string; caption?: string; credit?: string; people: boolean; peopleConsent: boolean };
const permitted = (p: RawPhoto) => !p.people || p.peopleConsent; // the schema already enforces this; kept as a safeguard
const toPhoto = (p: RawPhoto, credit?: string): Photo => ({ src: p.src, alt: p.alt, caption: p.caption, credit: p.credit ?? credit, thumb: thumbFor(p.src) });

const eventCategory = (t: string) => (t === 'award' ? 'award' : t === 'celebration' ? 'celebration' : t === 'conference' ? 'conference' : 'event');

export async function galleryAlbums(): Promise<Album[]> {
  const [events, albums] = await Promise.all([
    getCollection('events', ({ data }) => import.meta.env.DEV || !data.draft),
    getCollection('gallery', isPublished),
  ]);
  const byKey = new Map<string, Album>();
  for (const e of events) {
    const photos = e.data.gallery.filter(permitted).map((p) => toPhoto(p));
    if (!photos.length) continue;
    const category = eventCategory(e.data.type);
    byKey.set(`event:${e.id}`, {
      key: `event-${e.id}`, title: e.data.title, date: e.data.date, year: e.data.date.getUTCFullYear(),
      category, categoryLabel: CATEGORY_LABEL[category as keyof typeof CATEGORY_LABEL],
      href: `/lab/events/${e.id}/`, eventType: TYPE_LABEL[e.data.type], summary: e.data.summary, photos,
    });
  }
  for (const a of albums) {
    const photos = a.data.photos.filter(permitted).map((p) => toPhoto(p, a.data.credit));
    if (!photos.length) continue;
    const ev = a.data.event && events.find((e) => e.id === a.data.event!.id);
    const existing = ev && byKey.get(`event:${ev.id}`);
    if (existing) { existing.photos.push(...photos); continue; } // extra photos of an event join that event
    byKey.set(`album:${a.id}`, {
      key: a.id, title: a.data.title, date: a.data.date, year: a.data.date.getUTCFullYear(),
      category: a.data.category, categoryLabel: CATEGORY_LABEL[a.data.category],
      href: ev ? `/lab/events/${ev.id}/` : undefined, eventType: ev ? TYPE_LABEL[ev.data.type] : undefined,
      summary: a.data.summary ?? ev?.data.summary, photos,
    });
  }
  return [...byKey.values()].sort((a, b) => b.date.getTime() - a.date.getTime() || a.title.localeCompare(b.title));
}

export async function galleryInfo() {
  const albums = await galleryAlbums();
  const count = albums.reduce((n, a) => n + a.photos.length, 0);
  return { albums, count, pageActive: count > 0 && (GALLERY.forcePage || count >= GALLERY.minPhotos) };
}

/** Newest photos across all albums, for the lab overview strip. */
export const latestPhotos = (albums: Album[], n = GALLERY.overviewStrip) =>
  albums.flatMap((a) => a.photos.map((p) => ({ ...p, caption: p.caption ?? stripPlaceholders(a.title) }))).slice(0, n);
