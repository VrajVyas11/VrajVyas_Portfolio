// Writes the finished page into dist/index.html, so it reads without JavaScript and search engines see all of it.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { render } from '../dist-ssr/entry-server.js';

const file = new URL('../dist/index.html', import.meta.url);
const html = readFileSync(file, 'utf8');
if (!html.includes('<!--app-->')) throw new Error('The placeholder for the page is missing from index.html');
// The styles go into the page and the font is announced early, so the first view waits for one file only.
// The chess pieces are announced too. Otherwise a slow line finds out about them last.
const styles = html.match(/<link rel="stylesheet"[^>]*href="([^"]+)">/);
if (!styles) throw new Error('The stylesheet is missing from index.html');
const css = readFileSync(new URL(`../dist${styles[1]}`, import.meta.url), 'utf8').trim();
const pieces = readdirSync(new URL('../dist/assets/', import.meta.url)).find((name) => /^pieces-.*\.webp$/.test(name));
if (!pieces) throw new Error('The picture of the chess pieces is missing');
const font = css.match(/url\(([^)]+\.woff2)\)/)[1];
writeFileSync(file, html
  .replace(styles[0], () => `<link rel="preload" href="${font}" as="font" type="font/woff2" crossorigin>\n    <link rel="preload" href="/assets/${pieces}" as="image" type="image/webp">\n    <style>${css}</style>`)
  .replace('<!--app-->', () => render()));
// The sitemap carries the day of the build.
const site = 'https://vrajvyasportfolio.vercel.app/';
writeFileSync(new URL('../dist/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${site}</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
    <image:image><image:loc>${site}vraj-vyas.jpg</image:loc></image:image>
  </url>
</urlset>
`);
rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true });
console.log('Page written into dist/index.html');
