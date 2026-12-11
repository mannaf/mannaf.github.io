/**
 * Site settings. Change a value, commit, and the site updates.
 */

/**
 * Logo in the header.
 * - Default: your name in the serif font (text logo).
 * - Own logo: put the file in public/images/logo/ (SVG or PNG, transparent background,
 *   about 64–128 px tall) and set `image` to its path, e.g. '/images/logo/logo.svg'.
 *   Optional `imageDark` is used in dark mode (e.g. a white version of the logo).
 */
export const LOGO = {
  image: '/images/logo/mannaf-lab-mark.svg', // '' = text logo only
  imageDark: '', // optional dark-mode version
  showName: true, // show your name next to the image logo
  height: 32, // logo height in pixels in the header
};

/** How many items are shown where. */
export const HOME = {
  research: 2, // research projects on the homepage
  publications: 5, // selected (featured: true) publications on the homepage
  teams: 2, // research teams on the homepage
  groups: 2, // student groups on the homepage
  books: 2, // books on the homepage
  news: 3, // latest news on the homepage
};

/** News list: items per page (older items continue on /news/2/, /news/3/, …). */
export const NEWS_PER_PAGE = 10;

/**
 * Publications are deliberately NOT split into pages: all appear on /publications/
 * so that search and the year/type filters can find every paper instantly.
 */
