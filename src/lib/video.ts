/** Recognise a video URL. YouTube and Vimeo are embedded in privacy-enhanced mode; files play natively. */
export type VideoInfo =
  | { kind: 'youtube'; id: string; embed: string; watch: string }
  | { kind: 'vimeo'; id: string; embed: string; watch: string }
  | { kind: 'file'; src: string; type: string }
  | { kind: 'link'; href: string };

export function parseVideo(url: string): VideoInfo {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return { kind: 'youtube', id: yt[1], embed: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`, watch: `https://www.youtube.com/watch?v=${yt[1]}` };
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { kind: 'vimeo', id: vm[1], embed: `https://player.vimeo.com/video/${vm[1]}?dnt=1&autoplay=1`, watch: `https://vimeo.com/${vm[1]}` };
  const file = url.match(/\.(mp4|webm|ogg|mov)(\?.*)?$/i);
  if (file) return { kind: 'file', src: url, type: `video/${file[1].toLowerCase() === 'mov' ? 'mp4' : file[1].toLowerCase()}` };
  return { kind: 'link', href: url };
}
