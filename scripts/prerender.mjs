// Writes the finished pages into dist, so they read without JavaScript and search engines see all of them.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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
const site = 'https://vrajvyas.vercel.app/';
const shell = html
  .replace(styles[0], () => `<link rel="preload" href="${font}" as="font" type="font/woff2" crossorigin>\n    <link rel="preload" href="/assets/${pieces}" as="image" type="image/webp">\n    <style>${css}</style>`);
const write = (target, head, path) => writeFileSync(target, head.replace('<!--app-->', () => render(path)));
write(file, shell, '/');

// The page about me has its own title, description and address.
const swap = (text, from, to) => { if (!text.includes(from)) throw new Error(`Missing from index.html: ${from}`); return text.replaceAll(from, () => to); };
const title = shell.match(/<title>([^<]+)</)[1], description = shell.match(/<meta name="description" content="([^"]+)"/)[1];
let about = swap(shell, title, 'About Vraj Vyas | Software Developer from Gujarat, India');
about = swap(about, description, 'Vraj Vyas is an Indian software developer from Nadiad, Gujarat, and a Junior Software Engineer at WiseDV India. Experience, skills, education, projects and contact.');
about = swap(about, `<link rel="canonical" href="${site}"`, `<link rel="canonical" href="${site}about"`);
about = swap(about, `<meta property="og:url" content="${site}"`, `<meta property="og:url" content="${site}about"`);
about = about.replace(/("@id": ")[^"]+#page(",\s*"url": ")[^"]+"/, (_, id, url) => `${id}${site}about#page${url}${site}about"`);
if (!about.includes(`${site}about#page`)) throw new Error('The page entry is missing from the structured data');
about = about.replace(/\s*<link rel="preload"[^>]*as="image"[^>]*>/, ''); // no chess board on this page
mkdirSync(new URL('../dist/about/', import.meta.url), { recursive: true });
write(new URL('../dist/about/index.html', import.meta.url), about, '/about');
// The sitemap carries the day of the build.
const today = new Date().toISOString().slice(0, 10);
writeFileSync(new URL('../dist/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${site}</loc>
    <lastmod>${today}</lastmod>
    <image:image><image:loc>${site}vraj-vyas.jpg</image:loc></image:image>
  </url>
  <url>
    <loc>${site}about</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`);
rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true });
console.log('Pages written into dist');
