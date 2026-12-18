function isAbsoluteOrSpecialUrl(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('//')
  );
}

function normalizeRelativePath(rawPath: string): string {
  return rawPath.trim().replace(/^\.\//, '').replace(/^\/+/, '');
}

export function rewriteReadmeRelativeUrls(
  markdown: string,
  owner: string,
  repo: string,
  branch = 'main'
): string {
  const rawBase = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}`;
  const blobBase = `https://github.com/${owner}/${repo}/blob/${branch}`;

  // Rewrite Markdown images: ![alt](relative/path)
  let result = markdown.replace(
    /!\[([^\]]*)\]\(([^)\s]+)(\s+"[^"]*")?\)/g,
    (match, alt: string, url: string, title = '') => {
      if (isAbsoluteOrSpecialUrl(url)) return match;
      const clean = normalizeRelativePath(url);
      return `![${alt}](${rawBase}/${clean}${title})`;
    }
  );

  // Rewrite Markdown links (non-image): [text](relative/path)
  result = result.replace(
    /(^|[^!])\[([^\]]+)\]\(([^)\s]+)(\s+"[^"]*")?\)/g,
    (match, prefix: string, label: string, url: string, title = '') => {
      if (isAbsoluteOrSpecialUrl(url)) return match;
      const clean = normalizeRelativePath(url);
      return `${prefix}[${label}](${blobBase}/${clean}${title})`;
    }
  );

  // Rewrite HTML <img src="relative/path">
  result = result.replace(
    /(<img\b[^>]*\bsrc=["'])([^"']+)(["'])/gi,
    (match, before: string, url: string, after: string) => {
      if (isAbsoluteOrSpecialUrl(url)) return match;
      const clean = normalizeRelativePath(url);
      return `${before}${rawBase}/${clean}${after}`;
    }
  );

  return result;
}
