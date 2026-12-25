export function scrollToId(id) {
  const el = document.getElementById(id);
  el?.scrollIntoView();
  return Boolean(el);
}
