import Backdrop from '../components/Backdrop';
import Header from '../components/Header';
import { LINKS } from '../data/links';
import { PROJECTS } from '../data/projects';
import { number, useDownloads } from '../lib/useDownloads';
import { useRepos } from '../lib/useRepos';
import { Education, Experience, Portrait, Skills } from '../sections/About';
import Contact, { Footer } from '../sections/Contact';

const GLANCE: [string, string][] = [
  ['Works at', 'WiseDV India'],
  ['Home', 'Nadiad, Gujarat, India'],
  ['Degree', 'Master of Computer Applications'],
  ['Works with', 'React, Next.js and Node.js'],
  ['Speaks', 'English, Hindi and Gujarati'],
];

/** The page at /about: who I am, without the long project chapters of the home page. */
export default function AboutPage() {
  const repos = useRepos(), downloads = useDownloads();
  const stars = repos.reduce((sum, repo) => sum + repo.stars, 0);
  return (
    <>
      <a className="skip" href="#experience">Skip to the experience</a>
      <Backdrop />
      <Header repos={repos} away />
      <main>
        <section className="chapter wrap about about-page" id="about">
          <div>
            <h1>About Vraj Vyas</h1>
            <p className="statement">I am an Indian software developer from Nadiad, Gujarat.</p>
            <p>
              I work full stack: the screens people use, the server behind them and the database. At WiseDV India I am a Junior Software Engineer and build software for TV channels and streaming platforms. I came as
              an intern in December 2025 and stayed on as an engineer in April 2026.
            </p>
            <p>
              In my own time I publish open source. My repositories have {number(stars)} stars on GitHub, and developers have downloaded my text recognition package {number(downloads.total)} times from npm.
            </p>
            <p className="actions"><a className="button" href="#contact">Get in touch</a><a className="button quiet" href={LINKS.resume} target="_blank" rel="noreferrer">Resume</a><a className="button quiet" href="/">See my projects</a></p>
          </div>
          <Portrait />
          <dl className="glance">{GLANCE.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
        </section>
        <Experience />
        <section className="chapter wrap" id="built">
          <div className="section-head beside"><h2>What I have built</h2><p>Six projects, all open source.</p></div>
          <ul className="built">
            {PROJECTS.map((p) => (
              <li key={p.id}>
                <h3><a href={`/#${p.id}`}>{p.name}</a></h3>
                <p>{p.lead}</p>
                <p className="built-links">{p.live && <a href={p.live}>{p.id === 'ocr' ? 'View it on npm' : 'Open the app'}</a>}<a href={p.source}>Code</a></p>
              </li>
            ))}
          </ul>
        </section>
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer away />
    </>
  );
}
