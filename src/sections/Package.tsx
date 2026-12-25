import { useState } from 'react';
import { DownloadChart } from '../components/Downloads';
import { Line } from '../components/Icon';
import type { Downloads } from '../lib/useDownloads';

const INSTALL = 'npm install multilingual-purejs-ocr';
const SAMPLE = `import Ocr from 'multilingual-purejs-ocr';

const ocr = await Ocr.create({ language: 'en' });
const page = await ocr.detect('./page.jpg');

page.paragraphs[0];
// text: "BECAUSE OF YOU,"
// confidence: 0.923
// boundingBox: { left: 485, top: 61, width: 84 }`;

/** How often the npm package is installed, and how to use it. */
export default function Package({ downloads }: { downloads: Downloads }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(INSTALL); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* the command can still be selected */ } };
  return (
    <div className="package">
      <DownloadChart data={downloads} />
      <div className="usage">
        <h3>Three lines to use it</h3>
        <p className="install"><code>{INSTALL}</code><button type="button" className="icon" onClick={copy} aria-label={copied ? 'Command copied' : 'Copy the install command'}><Line name={copied ? 'check' : 'copy'} size={18} /></button></p>
        <pre tabIndex={0}><code>{SAMPLE.split('\n').map((line, i) => { const cut = line.indexOf('//'); return <span key={i}>{cut < 0 ? line : line.slice(0, cut)}{cut >= 0 && <em>{line.slice(cut)}</em>}{'\n'}</span>; })}</code></pre>
      </div>
    </div>
  );
}
