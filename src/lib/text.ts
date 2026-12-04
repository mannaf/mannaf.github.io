/** Plain-text version of a string with placeholders (for meta tags, alt text). */
export const stripPlaceholders = (s = '') => s.replace(/\[\[PLACEHOLDER:?\s*([^\]]*)\]\]/g, '$1');
export const hasPlaceholder = (s = '') => s.includes('[[PLACEHOLDER');
