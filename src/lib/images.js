// Images in public/ have web-sized copies in public/img (see scripts/optimize-images.py).
// Images uploaded in the admin panel are stored with a small copy next to them (see src/admin/upload.js).
// Anything else is returned unchanged.
const LOCAL = /^\/([^/]+)\.(?:png|jpe?g)$/i;
const UPLOADED = /^(https:\/\/.+\/media\/.+)\.(webp|jpg|png)$/;

export function webImage(src) {
  const uploaded = src?.match(UPLOADED);
  if (uploaded) return { src, srcSet: `${uploaded[1]}-sm.${uploaded[2]} 640w, ${src} 1600w` };
  const name = src?.match(LOCAL)?.[1];
  if (!name) return { src };
  return {
    src: `/img/${name}.webp`,
    srcSet: `/img/${name}-sm.webp 640w, /img/${name}.webp 1280w`,
  };
}
