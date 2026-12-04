/** Components available inside .mdx content without importing: <Figure>, <Gallery>, <Video>, <YouTube>. */
import Figure from './Figure.astro';
import Gallery from './Gallery.astro';
import Video from './Video.astro';
export const mdxComponents = { Figure, Gallery, Video, YouTube: Video };
