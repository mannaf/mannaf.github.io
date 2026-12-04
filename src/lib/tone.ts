/** Colour tones (see docs/DESIGN_SYSTEM.md). */
export const TONES = ['teal', 'indigo', 'coral', 'amber', 'green', 'rose', 'sky'] as const;
export type Tone = (typeof TONES)[number];

/** One tone per site section, used by page headers and section headers. */
export const SECTION_TONE = {
  about: 'teal', research: 'indigo', publications: 'coral', teaching: 'amber', teams: 'green', groups: 'rose',
  phd: 'rose', books: 'rose', resources: 'amber', news: 'sky', contact: 'teal', search: 'sky',
} as const satisfies Record<string, Tone>;

/** Stable colour for a label (tags, themes, keywords): same word → same colour everywhere. */
export function toneFor(label: string): Tone {
  let h = 0;
  for (const ch of label.toLowerCase()) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return TONES[h % TONES.length];
}
