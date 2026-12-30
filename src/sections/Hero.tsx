import { useEffect, useRef, useState } from 'react';
import { Spark } from '../components/Downloads';
import { Brand, Star } from '../components/Icon';
import { LINKS } from '../data/links';
import { PROJECTS } from '../data/projects';
import { number, type Downloads } from '../lib/useDownloads';
import type { Repo } from '../lib/useRepos';

/** Time on screen for the laptop at the start, for each project, and for one the visitor points at. The loop never stops. */
const FIRST = 2000, PAUSE = 1300, POINTED = 3500;
const LIST = PROJECTS.filter((p) => p.id !== 'windows');

/** The list and the sand belong together: the chosen project is the one the sand forms. */
export default function Hero({ repos, downloads }: { repos: Repo[]; downloads: Downloads }) {
  const stars = (name: string) => repos.find((r) => r.name === name)?.stars ?? 0;
  const [chosen, setChosen] = useState(-1);
  const [pointed, setPointed] = useState(false);
  const [turn, setTurn] = useState(0);
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => {
      if (section.current!.getBoundingClientRect().bottom > 200) { setPointed(false); setChosen((chosen + 1) % LIST.length); }
      else setTurn(turn + 1);
    }, chosen < 0 ? FIRST : pointed ? POINTED : PAUSE);
    return () => clearTimeout(timer);
  }, [chosen, pointed, turn]);
  const project = LIST[chosen];
  return (
    <section className="hero wrap" id="top" ref={section}>
      <div className="hero-text">
        <h1>Vraj Vyas</h1>
        <p className="role">Junior Software Engineer at <strong>WiseDV India</strong></p>
        <p className="hero-lead">At work I build software for TV channels and streaming platforms. In my own time I publish open source projects that other developers star, fork and install.</p>
        <div className="actions">
          <a className="button" href={`#${LIST[0].id}`}>See my projects</a>
          <a className="button quiet" href="#contact">Get in touch</a>
          <a className="icon" href={LINKS.github} aria-label="GitHub"><Brand name="GitHub" size={21} /></a>
          <a className="icon" href={LINKS.linkedin} aria-label="LinkedIn"><Brand name="LinkedIn" size={20} /></a>
        </div>
      </div>
      <div className="hero-stage" data-shape={project?.shape ?? 'code'} aria-hidden="true" />
      <ul className="index">
        {LIST.map((p, i) => (
          <li key={p.id} className={i === chosen ? 'chosen' : ''}>
            <a href={`#${p.id}`} onPointerEnter={() => { setPointed(true); setChosen(i); }} onFocus={() => { setPointed(true); setChosen(i); }}>
              <strong>{p.name}</strong>
              {p.id === 'ocr'
                ? <span><Spark data={downloads} /><em>{number(downloads.last)}</em> a week</span>
                : <span>{p.short}{p.id === 'chess' ? <em className="new">New</em> : <em><Star />{stars(p.repo)}<b className="unseen"> stars</b></em>}</span>}
            </a>
            {i === chosen && <i key={`${chosen} ${pointed}`} style={{ animationDuration: `${pointed ? POINTED : PAUSE}ms` }} />}
          </li>
        ))}
      </ul>
    </section>
  );
}
