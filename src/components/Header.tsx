import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LINKS } from '../data/links';
import { PROJECTS } from '../data/projects';
import type { Repo } from '../lib/useRepos';
import { Brand, Line, Logo, Star } from './Icon';
import { Picture } from './Showcase';

const SECTIONS = [['about', 'About'], ['experience', 'Experience'], ['skills', 'Skills'], ['education', 'Education'], ['contact', 'Contact']];
const useBrowserLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** `away` is set on every page but the home page, where the project chapters are. */
export default function Header({ repos, away = false }: { repos: Repo[]; away?: boolean }) {
  const [light, setLight] = useState(true);
  const [here, setHere] = useState('');
  const [open, setOpen] = useState<'' | 'projects' | 'all'>('');
  const [shown, setShown] = useState(0);
  const [slide, setSlide] = useState<{ left: number; width: number } | null>(null);
  const bar = useRef<HTMLElement>(null), links = useRef<HTMLElement>(null);
  useEffect(() => setLight(document.documentElement.dataset.theme === 'light'), []);
  useEffect(() => {
    // The section in the middle of the screen is the current one.
    const watch = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setHere(e.target.id); }), { rootMargin: '-45% 0px -54% 0px' });
    document.querySelectorAll('main > section[id]').forEach((section) => watch.observe(section));
    return () => watch.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { bar.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus(); setOpen(''); } };
    const press = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setOpen(''); };
    addEventListener('keydown', key); addEventListener('pointerdown', press);
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', press); };
  }, [open]);
  const project = PROJECTS.find((p) => p.id === here), inProjects = !!project || here === 'code';
  // The highlight slides to the current link.
  useBrowserLayout(() => {
    const place = () => { const link = links.current?.querySelector<HTMLElement>('.here'); setSlide(link ? { left: link.offsetLeft, width: link.offsetWidth } : null); };
    place();
    document.fonts?.ready.then(place);
    addEventListener('resize', place);
    return () => removeEventListener('resize', place);
  }, [here]);
  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    if (next) document.documentElement.dataset.theme = 'light'; else delete document.documentElement.dataset.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#f7f7f5' : '#0b0c0e');
    try { localStorage.setItem('look', next ? 'light' : 'dark'); } catch { /* storage is optional */ }
  };
  const close = () => setOpen(''), home = away ? '/' : '';
  const preview = PROJECTS[shown], picture = preview.views[preview.id === 'calories' ? 1 : 0];
  return (
    <header className="bar" ref={bar}>
      <div className="bar-inner">
        <a href={away ? '/' : '#top'} className="mark island" onClick={close} aria-label={away ? 'Vraj Vyas, home page' : 'Vraj Vyas, back to the top'}><Logo /><span>Vraj Vyas</span></a>
        <nav aria-label="Sections" className="bar-links island" ref={links}>
          {slide && <i className="slide" style={{ width: slide.width, transform: `translateX(${slide.left}px)` }} />}
          <button type="button" aria-expanded={open === 'projects'} aria-controls="projects-menu" className={inProjects ? 'here' : ''} onClick={() => { setShown(Math.max(0, PROJECTS.findIndex((p) => p.id === here))); setOpen(open === 'projects' ? '' : 'projects'); }}>
            {project ? <><b className="unseen">Projects, now at </b>{project.id === 'ocr' ? 'OCR package' : project.name}</> : 'Projects'} <Line name="down" size={16} />
          </button>
          {SECTIONS.map(([id, label]) => <a key={id} href={`#${id}`} className={here === id ? 'here' : ''} aria-current={here === id ? 'true' : undefined} onClick={close}>{label}</a>)}
        </nav>
        <div className="bar-side island">
          <a className="star-count wide-only" href={LINKS.github} aria-label={`${repos.reduce((sum, r) => sum + r.stars, 0)} stars on GitHub`}><Brand name="GitHub" size={19} /><Star size={15} />{repos.reduce((sum, r) => sum + r.stars, 0)}</a>
          <button type="button" className="icon" onClick={toggleTheme} aria-label={light ? 'Use the dark theme' : 'Use the light theme'}><Line name={light ? 'moon' : 'sun'} /></button>
          <a className="button small wide-only" href={LINKS.resume} target="_blank" rel="noreferrer">Resume</a>
          <button type="button" className="icon narrow-only" aria-expanded={open === 'all'} aria-controls="projects-menu" onClick={() => setOpen(open === 'all' ? '' : 'all')} aria-label={open === 'all' ? 'Close the menu' : 'Open the menu'}><Line name={open === 'all' ? 'close' : 'menu'} size={22} /></button>
        </div>
        <div className="panel" id="projects-menu" hidden={!open}>
          <ul>
            {PROJECTS.map((p, i) => (
              <li key={p.id}><a href={`${home}#${p.id}`} className={i === shown ? 'shown' : ''} onClick={close} onPointerEnter={() => setShown(i)} onFocus={() => setShown(i)}><strong>{p.name}</strong><span>{p.short}</span></a></li>
            ))}
            <li><a href={`${home}#code`} onClick={close}><strong>More on GitHub</strong><span>All other repositories</span></a></li>
          </ul>
          {open === 'projects' && (
            <div className="panel-view" aria-hidden="true">
              <div className={preview.size[1] > preview.size[0] ? 'tall' : ''}>{picture ? <Picture key={picture.src} view={picture} size={preview.size} /> : <pre>{'npm install\nmultilingual-purejs-ocr'}</pre>}</div>
              <p>{preview.lead}</p>
            </div>
          )}
          <div className="panel-more">
            {SECTIONS.map(([id, label]) => <a key={id} href={`#${id}`} onClick={close}>{label}</a>)}
            <a href={LINKS.resume} target="_blank" rel="noreferrer">Resume</a><a href={LINKS.github}>GitHub</a><a href={LINKS.linkedin}>LinkedIn</a>
          </div>
        </div>
      </div>
    </header>
  );
}
