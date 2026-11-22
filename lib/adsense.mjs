import fs from 'node:fs';
import path from 'node:path';

const script = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4109344249041101" crossorigin="anonymous"></script>';

export function addAdSense(directory, origin) {
  if (origin !== 'https://lakbay.online') return [];

  const pages = fs.readdirSync(directory, { recursive: true })
    .filter(file => file.endsWith('.html') && !['admin.html', '404.html'].includes(file));
  const changed = [];
  for (const page of pages) {
    const file = path.join(directory, page);
    const html = fs.readFileSync(file, 'utf8');
    const head = html.match(/<head\b[^>]*>[\s\S]*?<\/head>/i)?.[0];
    if (!head) throw new Error(`Missing HTML head in ${page}`);
    if (html.includes(script) && head.includes(script)) continue;
    if (html.includes('pagead/js/adsbygoogle.js')) throw new Error(`Existing AdSense script in ${page}`);
    fs.writeFileSync(file, html.replace(/<\/head>/i, `${script}</head>`));
    changed.push(page);
  }
  return changed;
}
