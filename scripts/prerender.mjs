// Writes the finished page into dist/index.html, so it reads without JavaScript and search engines see all of it.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { render } from '../dist-ssr/entry-server.js';

const file = new URL('../dist/index.html', import.meta.url);
const html = readFileSync(file, 'utf8');
if (!html.includes('<!--app-->')) throw new Error('The placeholder for the page is missing from index.html');
writeFileSync(file, html.replace('<!--app-->', () => render()));
rmSync(new URL('../dist-ssr', import.meta.url), { recursive: true });
console.log('Page written into dist/index.html');
