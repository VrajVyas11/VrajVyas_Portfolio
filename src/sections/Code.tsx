import { useState } from 'react';
import { Brand, Star } from '../components/Icon';
import { LINKS } from '../data/links';
import { PROJECTS } from '../data/projects';
import type { Repo } from '../lib/useRepos';

// Checked on 25 December 2026: these demos no longer answer, so only their code is linked.
const OFFLINE = new Set(['Next-JS_Imaginify', 'Next_JS_Anime_Filter-Scroll', 'Next_JS_AUTH_Project', 'Redis_Rate_Limiting_API']);
const HIDDEN = new Set(['Other', 'VrajVyas_Portfolio', ...PROJECTS.map((p) => p.repo)]);
/** Projects with a picture. The rest follows as a list of names. */
const SHOWN = [
  { repo: 'easyocr-js', image: 'easyocr', name: 'easyocr-js', text: 'Runs EasyOCR from Node.js.', alt: 'A comic page with the text areas marked' },
  { repo: 'Next-JS_Imaginify', image: 'imaginify', name: 'Imaginify', text: 'Restores, fills and recolours photos with AI.', alt: 'Home page of Imaginify with its tools and recent edits' },
  { repo: 'React_Native-Voiced_AI_Chat_Image_Bot', image: 'chatbot', name: 'AI voice chat', text: 'A mobile assistant that talks and draws.', alt: 'Two screens of the chat app' },
  { repo: 'Vaadin_Chat_App', image: 'vaadin', name: 'Vaadin Chat', text: 'Group chat with files and an AI bot.', alt: 'A conversation in the chat app with its channels' },
  { repo: 'Next_JS_Anime_Filter-Scroll', image: 'anime', name: 'Anime Explorer', text: 'Filters and endless scrolling with Next.js.', alt: 'Home page of the anime explorer' },
  { repo: 'REACT_PWA_Drawboard', image: 'drawboard', name: 'Drawboard', text: 'A drawing app that installs from the browser.', alt: 'The drawing app in its own window' },
];
const title = (name: string) => (name === name.toLowerCase() ? name : name.replace(/[_-]+/g, ' ').trim());

export default function Code({ repos }: { repos: Repo[] }) {
  const [all, setAll] = useState(false);
  const list = repos.filter((r) => !HIDDEN.has(r.name)).sort((a, b) => b.stars - a.stars || b.pushed.localeCompare(a.pushed));
  const rest = list.filter((r) => !SHOWN.some((s) => s.repo === r.name));
  return (
    <section className="chapter wrap" id="code">
      <div className="section-head beside"><h2>More on GitHub</h2><p>Smaller projects, packages and experiments.</p></div>
      <ul className="shots">
        {SHOWN.map(({ repo: name, image, name: label, text, alt }) => {
          const repo = list.find((r) => r.name === name);
          const demo = repo?.homepage && !OFFLINE.has(name) ? repo.homepage : '';
          return (
            <li key={name}>
              <a href={`https://github.com/${repo?.fullName ?? `VrajVyas11/${name}`}`}>
                <img src={`/more/${image}.webp`} alt={alt} width="860" height="430" loading="lazy" />
                <h3>{label}{!!repo?.stars && <span><Star />{repo.stars}<b className="unseen"> stars</b></span>}</h3>
              </a>
              <p>{text}{demo && <> <a href={demo}>{demo.includes('npmjs') ? 'npm' : 'Demo'}</a></>}</p>
            </li>
          );
        })}
      </ul>
      {all && (
        <ul className="rest" id="more-repos">
          {rest.map((repo) => (
            <li key={repo.fullName}>
              <a href={`https://github.com/${repo.fullName}`}><Brand name={repo.language} size={16} />{title(repo.name)}</a>
              {repo.stars > 0 && <span><Star />{repo.stars}<b className="unseen"> stars</b></span>}
            </li>
          ))}
        </ul>
      )}
      <p className="actions centre">
        <button type="button" className="button quiet" aria-expanded={all} aria-controls="more-repos" onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show ${rest.length} more`}</button>
        <a className="button quiet" href={LINKS.github}><Brand name="GitHub" />GitHub profile</a>
      </p>
    </section>
  );
}
