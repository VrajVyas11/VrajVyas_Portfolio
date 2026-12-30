import { Brand, Line, type LineIcon } from '../components/Icon';
import { LINKS } from '../data/links';
import { number, type Downloads } from '../lib/useDownloads';

const SKILLS: [string, string[]][] = [
  ['Front end', ['React', 'Next.js', 'Tailwind CSS', 'Redux', 'Zustand', 'TanStack Query', 'Bootstrap', 'shadcn/ui']],
  ['Back end', ['Node.js', 'Express.js', '.NET', 'Spring', 'Spring Boot', 'PHP', 'GraphQL']],
  ['Databases', ['MongoDB', 'PostgreSQL', 'MySQL', 'SQLite', 'MariaDB', 'Prisma', 'Redis', 'Supabase', 'Firebase', 'Appwrite']],
  ['Languages', ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Python', 'Java', 'C++', 'Dart']],
  ['Mobile', ['React Native', 'Flutter', 'Android', 'PWA']],
  ['Tools', ['Docker', 'Linux', 'Git', 'GitHub', 'GitHub Actions', 'Vite', 'Webpack', 'Postman', 'npm']],
];
const BROADCAST: [LineIcon, string, string][] = [
  ['play', 'Playout', 'channels on air, on schedule'], ['insert', 'Ad insertion', 'adverts inside live streams'],
  ['pulse', 'Stream monitoring', 'watches channels for faults'], ['screen', 'OTT', 'video for apps and smart TVs'],
];
const JOBS = [
  { what: 'Junior Software Engineer', where: 'WiseDV India', when: 'Since 20 April 2026', text: 'I build software for TV channels and streaming platforms. The company’s products cover the whole way to the viewer:', now: true },
  { what: 'Intern', where: 'WiseDV India', when: '7 December 2025 to 20 April 2026', text: 'The last part of my master’s degree. I stayed on as an engineer.' },
  { what: 'Software development intern', where: 'CodeEwing Pvt. Ltd., Vadodara', when: 'December 2023 to April 2024', text: 'Front-end and back-end projects with modern web technologies.' },
];
const SCHOOLS = [
  { what: 'Master of Computer Applications', where: 'Maharaja Sayajirao University, Vadodara', when: '2024 to April 2026', text: 'Advanced studies in computer science with a focus on software development and modern web technologies.', image: 'msu', alt: 'Building of the Maharaja Sayajirao University' },
  { what: 'Bachelor of Computer Applications', where: 'Dharmsinh Desai University, Nadiad', when: 'April 2024', text: 'Final result 87%. Specialised in web and mobile application development.', image: 'ddu', alt: 'Building of the Dharmsinh Desai University' },
  { what: 'Higher Secondary Certificate', where: 'Sharda Mandir Day School', when: 'May 2021', text: 'Final result 81%, commerce stream.', image: 'sharda-mandir', alt: 'Sharda Mandir Day School' },
  { what: 'Secondary School Certificate', where: 'Sharda Mandir Day School', when: 'March 2019', text: 'Final result 81.33%.', image: 'sharda-mandir', alt: 'Sharda Mandir Day School' },
];

export function Portrait() {
  return (
    <div className="stage" data-shape="portrait" role="img" aria-label="Portrait of Vraj Vyas, drawn with grains of sand">
      <noscript><img src="/vraj-vyas.jpg" width="960" height="960" alt="Portrait of Vraj Vyas, software developer" /></noscript>
    </div>
  );
}

export function About({ downloads }: { downloads: Downloads }) {
  return (
    <section className="chapter wrap about" id="about">
      <div>
        <h2>About me</h2>
        <p className="statement">I take an idea all the way to an app that people open and use.</p>
        <p>
          I am Vraj Vyas, a full stack software developer from Nadiad, India. By day I work on broadcast software at WiseDV India. My own projects are mostly React, Next.js and Node.js, and when one
          needs something else, I learn it: Flutter for the calories tracker, WebAssembly for the chess engine, machine learning models for reading manga.
        </p>
        <p>All of it is open source, and my OCR package has {number(downloads.total)} downloads.</p>
        <ul>
          <li><Line name="pin" />Nadiad, Gujarat, India</li>
          <li><Line name="speech" />English, Hindi and Gujarati</li>
        </ul>
        <p className="actions"><a className="button" href="#contact">Get in touch</a><a className="button quiet" href={LINKS.resume} target="_blank" rel="noreferrer">Resume</a><a className="button quiet" href="/about">More about me</a></p>
      </div>
      <Portrait />
    </section>
  );
}

export function Experience() {
  return (
    <section className="chapter wrap education" id="experience">
      <div className="education-side">
        <h2>Experience</h2>
        <div className="stage" data-shape="dish" aria-hidden="true" />
      </div>
      <ol className="path jobs">
        {JOBS.map((job) => (
          <li key={job.what} className={job.now ? 'now' : ''}>
            <div>
              <p className="when">{job.when}</p><h3>{job.what}</h3><p className="where">{job.where}</p><p>{job.text}</p>
              {job.now && <ul>{BROADCAST.map(([icon, name, text]) => <li key={name}><Line name={icon} size={22} /><strong>{name}</strong><span>{text}</span></li>)}</ul>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Skills() {
  return (
    <section className="chapter wrap" id="skills">
      <div className="section-head beside"><h2>Skills</h2><p>The tools I have built and studied with.</p></div>
      <div className="skills">
        {SKILLS.map(([group, names]) => (
          <div key={group}>
            <h3>{group}</h3>
            <ul>{names.map((name) => <li key={name}><Brand name={name === 'React Native' ? 'React' : name} size={20} />{name === 'Zustand' && <b aria-hidden="true">Z</b>}{name}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section className="chapter wrap education" id="education">
      <div className="education-side">
        <h2>Education</h2>
        <div className="stage" data-shape="cap" aria-hidden="true" />
      </div>
      <div>
        <ol className="path">
          {SCHOOLS.map((s) => (
            <li key={s.what}>
              <img src={`/school/${s.image}.webp`} width="150" height="100" loading="lazy" alt={s.alt} />
              <div><p className="when">{s.when}</p><h3>{s.what}</h3><p className="where">{s.where}</p><p>{s.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
