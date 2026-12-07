/**
 * Prefix an internal path with the configured base path, so links work both on
 * GitHub Pages (served under /blackwellhw/) and on a custom domain (served at /).
 */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}
