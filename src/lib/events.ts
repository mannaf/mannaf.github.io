/** Lab events: upcoming vs past (Asia/Dhaka calendar date), formatting, categories. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type LabEvent = CollectionEntry<'events'>;
export const TYPE_LABEL: Record<LabEvent['data']['type'], string> = {
  conference: 'Conference', workshop: 'Workshop', seminar: 'Seminar', 'guest-lecture': 'Guest lecture',
  'research-meeting': 'Research meeting', training: 'Training programme', celebration: 'Academic celebration', award: 'Award and achievement',
};
export const TYPE_TONE: Record<LabEvent['data']['type'], string> = {
  conference: 'indigo', workshop: 'teal', seminar: 'sky', 'guest-lecture': 'coral', 'research-meeting': 'green', training: 'amber', celebration: 'rose', award: 'amber',
};

/** Today's date in Bangladesh as YYYY-MM-DD (the site's calendar). */
export const todayDhaka = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });
/** YYYY-MM-DD of a front-matter date (YAML dates are UTC midnight). */
export const ymd = (d: Date) => d.toISOString().slice(0, 10);
export const lastDay = (e: LabEvent) => ymd(e.data.endDate ?? e.data.date);
export const isUpcoming = (e: LabEvent, today = todayDhaka()) => lastDay(e) >= today;

export async function allEvents() {
  const list = await getCollection('events', ({ data }) => import.meta.env.DEV || !data.draft);
  const today = todayDhaka();
  const upcoming = list.filter((e) => isUpcoming(e, today)).sort((a, b) => +a.data.date - +b.data.date); // soonest first
  const past = list.filter((e) => !isUpcoming(e, today)).sort((a, b) => +b.data.date - +a.data.date); // newest first
  return { list, upcoming, past, today };
}

const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });
/** "15 January 2027" or "15–16 January 2027" or "30 January – 2 February 2027". */
export function dateRange(e: LabEvent) {
  const { date: a, endDate: b } = e.data;
  if (!b || ymd(a) === ymd(b)) return fmt(a, { day: 'numeric', month: 'long', year: 'numeric' });
  if (a.getUTCMonth() === b.getUTCMonth() && a.getUTCFullYear() === b.getUTCFullYear()) return `${a.getUTCDate()}–${fmt(b, { day: 'numeric', month: 'long', year: 'numeric' })}`;
  return `${fmt(a, { day: 'numeric', month: 'long' })} – ${fmt(b, { day: 'numeric', month: 'long', year: 'numeric' })}`;
}
export const timeRange = (e: LabEvent) => (e.data.startTime ? `${e.data.startTime}${e.data.endTime ? `–${e.data.endTime}` : ''} (Bangladesh time)` : undefined);
