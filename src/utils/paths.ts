export function resolveMarkdownLink(currentDocPath: string, href: string): string | null {
  if (!href) return null;
  if (/^(https?:|mailto:|#)/i.test(href)) return null;

  const cleanHref = decodeURIComponent(href.split('#')[0].split('?')[0]).trim();
  if (!cleanHref || !/\.md$/i.test(cleanHref)) return null;

  if (cleanHref.startsWith('/')) {
    return cleanHref.replace(/^\/+/, '');
  }

  const baseParts = currentDocPath.split('/').slice(0, -1);
  const relParts = cleanHref.split('/');

  for (const part of relParts) {
    if (!part || part === '.') continue;
    if (part === '..') {
      baseParts.pop();
    } else {
      baseParts.push(part);
    }
  }

  return baseParts.join('/');
}
