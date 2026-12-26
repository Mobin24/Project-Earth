import { supabase } from '../lib/supabase';

// Photos are made smaller in the browser. They are only uploaded when the form is saved.
const BIG = [1600, 2000];
const SMALL = [640, 800];
const waiting = new Map(); // preview address -> { files, uploaded }

async function resize(bitmap, [maxWidth, maxHeight], keepsTransparency) {
  const scale = Math.min(1, maxWidth / bitmap.width, maxHeight / bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext('2d');
  context.imageSmoothingQuality = 'high';
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const encode = (type) => new Promise((resolve) => { canvas.toBlob(resolve, type, 0.82); });
  const webp = await encode('image/webp');
  if (webp?.type === 'image/webp') return webp;
  // Safari cannot make WebP files
  return encode(keepsTransparency ? 'image/png' : 'image/jpeg');
}

// Returns an address that works as a preview right away
export async function preparePhoto(file) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new Error(`“${file.name}” cannot be used. Choose a JPG, PNG or WebP photo.`);
  }
  const keepsTransparency = file.type !== 'image/jpeg';
  const files = [await resize(bitmap, BIG, keepsTransparency), await resize(bitmap, SMALL, keepsTransparency)];
  bitmap.close();
  const preview = URL.createObjectURL(files[0]);
  waiting.set(preview, { files, uploaded: null });
  return preview;
}

async function upload(preview, folder) {
  const photo = waiting.get(preview);
  if (photo.uploaded) return photo.uploaded;
  const extension = { 'image/webp': 'webp', 'image/png': 'png', 'image/jpeg': 'jpg' }[photo.files[0].type];
  const name = `${folder}/${crypto.randomUUID()}`;
  const paths = [`${name}.${extension}`, `${name}-sm.${extension}`];
  const media = supabase.storage.from('media');
  const results = await Promise.all(paths.map((path, i) =>
    media.upload(path, photo.files[i], { contentType: photo.files[i].type, cacheControl: '31536000' })));
  if (results.some((result) => result.error)) throw new Error('The photo could not be uploaded. Check your internet connection and save again.');
  photo.uploaded = media.getPublicUrl(paths[0]).data.publicUrl;
  return photo.uploaded;
}

// Uploads every new photo in the form values and puts the final addresses in their place
export async function uploadPhotos(value, folder) {
  if (typeof value === 'string') return waiting.has(value) ? upload(value, folder) : value;
  if (Array.isArray(value)) return Promise.all(value.map((item) => uploadPhotos(item, folder)));
  if (value && typeof value === 'object') {
    const entries = await Promise.all(Object.entries(value).map(async ([key, item]) => [key, await uploadPhotos(item, folder)]));
    return Object.fromEntries(entries);
  }
  return value;
}

// Removes the uploaded files of an item that is deleted for good. Photos that came with the site are not touched.
export async function removePhotos(row) {
  const names = [...JSON.stringify(row).matchAll(/\/object\/public\/media\/([\w/-]+)\.(webp|png|jpg)/g)];
  const paths = names.flatMap(([, name, extension]) => [`${name}.${extension}`, `${name}-sm.${extension}`]);
  if (paths.length) await supabase.storage.from('media').remove(paths);
}
