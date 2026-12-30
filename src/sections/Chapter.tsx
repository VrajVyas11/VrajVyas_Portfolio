import type { ReactNode } from 'react';
import { Star, Tech } from '../components/Icon';
import Showcase, { Phones } from '../components/Showcase';
import Package from './Package';
import type { Project } from '../data/projects';
import { about, number, type Downloads } from '../lib/useDownloads';
import type { Repo } from '../lib/useRepos';

interface Props { project: Project; repo?: Repo; downloads: Downloads; flip?: boolean; children?: ReactNode }

/** One project: what it is, a look at every part of it, and how it was made. */
export default function Chapter({ project: p, repo, downloads, flip, children }: Props) {
  // Star, fork and download counts are current, the other figures are fixed.
  const facts = p.facts.map(([value, label]) => [repo && label === 'stars on GitHub' ? String(repo.stars) : repo && label === 'forks' ? String(repo.forks) : label === 'downloads from npm' ? about(downloads.total) : label === 'in the busiest week' ? number(downloads.peak.count) : value, label]);
  return (
    <section className="chapter wrap" id={p.id} aria-labelledby={`${p.id}-title`}>
      <div className={`intro ${flip ? 'flip' : ''}`}>
        <div className="intro-text">
          <h2 id={`${p.id}-title`}>{p.name}</h2>
          <p className="lead">{p.lead}</p>
          {p.text.map((t) => <p key={t}>{t}</p>)}
          <dl className="facts">{facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{label.startsWith('stars') && <Star size={24} />}{value}</dd></div>)}</dl>
          <p className="actions">
            {p.live && <a className="button" href={p.live}>{p.id === 'ocr' ? 'View it on npm' : 'Open the app'}</a>}
            <a className={p.live ? 'button quiet' : 'button'} href={p.source}>View the code</a>
          </p>
          {p.hosting && <p className="aside">{p.hosting}</p>}
        </div>
        <div className="stage" data-shape={p.shape} aria-hidden="true" />
      </div>
      {p.id === 'calories'
        ? <Phones size={p.size} views={p.views} framed />
        : p.id === 'ocr' ? <Package downloads={downloads} />
        : <Showcase name={p.name} views={p.views} size={p.size} layout={p.id === 'chess' || p.id === 'pdf' ? 'side' : 'top'} />}
      {p.phones && <Phones {...p.phones} />}
      {p.notes.length > 0 && <div className="notes">{p.notes.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>}
      <Tech names={p.tech} />
      {children}
    </section>
  );
}
