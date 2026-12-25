import { useEffect, useRef, useState } from 'react';
import { Spark } from '../components/Downloads';
import { Brand, Star } from '../components/Icon';
import { number, type Downloads } from '../lib/useDownloads';
import type { Repo } from '../lib/useRepos';

const SHOWN: [string, string, string][] = [
  ['AI_Manga_Reader', 'AI Manga Reader', '#manga'], ['PDF-Manipulator', 'PDF Manipulator', '#pdf'], ['AI_Calories_Tracker', 'AI Calories Tracker', '#calories'],
  ['Multilingual_PureJS_Based_OCR', 'multilingual-purejs-ocr', '#ocr'], ['React_Windows_11', 'Windows 11 in React', '#windows'],
];

/** Every star on GitHub, drawn one by one. */
export default function Stars({ repos, downloads }: { repos: Repo[]; downloads: Downloads }) {
  const [seen, setSeen] = useState(false), [ready, setReady] = useState(false), [lit, setLit] = useState(-1);
  const wall = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setSeen(true); watch.disconnect(); } }, { threshold: 0.35 });
    watch.observe(wall.current!);
    return () => watch.disconnect();
  }, []);
  // Once all have appeared, they answer the pointer without delay.
  useEffect(() => {
    if (!seen) return;
    const timer = setTimeout(() => setReady(true), 1600);
    return () => clearTimeout(timer);
  }, [seen]);
  const total = repos.reduce((sum, r) => sum + r.stars, 0);
  const rows = SHOWN.map(([repo, name, href]) => {
    const found = repos.find((r) => r.name === repo);
    return { name, href, stars: found?.stars ?? 0 };
  });
  rows.push({ name: 'Everything else', href: '#code', stars: total - rows.reduce((sum, r) => sum + r.stars, 0) });
  // Every star knows its project, so pointing at a project lights the stars it was given.
  const owners = rows.flatMap((row, i) => Array<number>(row.stars).fill(i));
  return (
    <section className="chapter wrap stars" id="stars">
      <div className="stage" data-shape="star" aria-hidden="true" />
      <div>
        <h2><span>{total}</span> stars on GitHub</h2>
        <div ref={wall} className={`wall ${seen ? 'seen' : ''} ${lit >= 0 ? 'picking' : ''}`} aria-hidden="true" onPointerLeave={() => setLit(-1)}>
          {owners.map((owner, i) => <i key={i} className={owner === lit ? 'lit' : ''} style={{ transitionDelay: seen && lit < 0 && !ready ? `${i * 7}ms` : undefined }} onPointerEnter={() => setLit(owner)}><Star size={20} /></i>)}
        </div>
        <ul className="given" onPointerLeave={() => setLit(-1)}>
          {rows.map((row, i) => (
            <li key={row.name}>
              <a href={row.href} className={i === lit ? 'lit' : ''} onPointerEnter={() => setLit(i)} onFocus={() => setLit(i)} onBlur={() => setLit(-1)}>
                <b>{row.stars}<span className="unseen"> stars</span></b><span>{row.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="proud">
        <a href="#ocr" className="proud-ocr">
          <h3><Brand name="npm" size={22} />multilingual-purejs-ocr</h3>
          <p className="big"><strong>{number(downloads.total)}</strong> downloads from npm</p>
          <dl>
            {downloads.streak > 3 && <div><dt>weeks in a row over 1,000</dt><dd>{downloads.streak}</dd></div>}
            <div><dt>in the last three months</dt><dd>{number(downloads.quarter)}</dd></div>
            <div><dt>in the busiest week</dt><dd>{number(downloads.peak.count)}</dd></div>
          </dl>
          <Spark data={downloads} />
        </a>
        <a href="#manga" className="proud-manga">
          <h3>AI Manga Reader</h3>
          <p className="big"><strong>5,300</strong> active users in three<br />weeks, autumn 2025</p>
          <dl>
            <div><dt>stars</dt><dd><Star size={20} />{rows[0].stars}</dd></div>
            <div><dt>forks</dt><dd>{repos.find((r) => r.name === 'AI_Manga_Reader')?.forks}</dd></div>
          </dl>
          <span className="proud-phones" aria-hidden="true">
            <img src="/work/manga-m-home-dark.webp" alt="" width="694" height="1080" loading="lazy" /><img src="/work/manga-m-translated-dark.webp" alt="" width="694" height="1080" loading="lazy" />
          </span>
        </a>
      </div>
    </section>
  );
}
