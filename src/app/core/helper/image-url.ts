// Builds a safe image URL from the API base and the path returned by the server.
// The server returns paths like "image\\abc.jpg" (Path.Combine on Windows) - this normalises the
// slashes and makes sure there is exactly one "/" between the base url and the path.
export function buildImageUrl(baseUrl: string, path?: string | null): string {
  if (!path) {
    return 'assets/Cart.png';
  }

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const base = (baseUrl || '').replace(/\/+$/, '');
  const relative = path.replace(/\\/g, '/').replace(/^\/+/, '');
  return `${base}/${relative}`;
}
