import Backdrop from './components/Backdrop';
import ChessPuzzle from './components/ChessPuzzle';
import Header from './components/Header';
import { PROJECTS } from './data/projects';
import { useDownloads } from './lib/useDownloads';
import { useRepos } from './lib/useRepos';
import { About, Education, Experience, Skills } from './sections/About';
import Chapter from './sections/Chapter';
import Code from './sections/Code';
import Contact, { Footer } from './sections/Contact';
import Hero from './sections/Hero';
import Reader from './sections/Reader';
import Stars from './sections/Stars';

export default function App() {
  const repos = useRepos(), downloads = useDownloads();
  return (
    <>
      <a className="skip" href={`#${PROJECTS[0].id}`}>Skip to the projects</a>
      <Backdrop />
      <Header repos={repos} />
      <main>
        <Hero repos={repos} downloads={downloads} />
        <Stars repos={repos} downloads={downloads} />
        {PROJECTS.map((project, i) => (
          <Chapter key={project.id} project={project} downloads={downloads} flip={i % 2 === 0} repo={repos.find((r) => r.name === project.repo)}>
            {project.id === 'chess' && <ChessPuzzle />}
            {project.id === 'ocr' && <Reader />}
          </Chapter>
        ))}
        <Code repos={repos} />
        <About downloads={downloads} />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
