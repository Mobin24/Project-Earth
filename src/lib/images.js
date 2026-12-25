// Images in public/ have web-sized copies in public/img (see scripts/optimize-images.py).
// Anything else, such as a full URL, is returned unchanged.
const LOCAL = /^\/([^/]+)\.(?:png|jpe?g)$/i;

export function webImage(src) {
  const name = src?.match(LOCAL)?.[1];
  if (!name) return { src };
  return {
    src: `/img/${name}.webp`,
    srcSet: `/img/${name}-sm.webp 640w, /img/${name}.webp 1280w`,
  };
}
