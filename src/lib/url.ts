/** Prefixes an internal path with the configured base, e.g. "/blog". */
export const url = (path: string): string =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
