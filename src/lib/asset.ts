/**
 * Resolve a file in /public (e.g. '/images/products/x.jpg') against the
 * build's base path. Production uses '/', the preview build uses './'.
 */
export function asset(path: string): string {
  if (!path || /^https?:\/\//.test(path)) return path;
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}
