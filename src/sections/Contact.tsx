import { useState, type FormEvent } from 'react';
import { Brand, Line, Logo } from '../components/Icon';
import { EMAIL, LINKS } from '../data/links';
import { PROJECTS } from '../data/projects';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { location.href = `mailto:${EMAIL}`; }
  };
  // There is no server behind this form. It opens the visitor's own email app or WhatsApp with the message filled in.
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget), name = String(data.get('name')).trim(), message = String(data.get('message')).trim();
    const byWhatsApp = ((event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === 'whatsapp';
    const text = `${message}\n\n${name}`;
    if (byWhatsApp) window.open(`${LINKS.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    else location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Message from ${name}`)}&body=${encodeURIComponent(text)}`;
  };
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Get in touch</h2>
          <p className="lead">Write to me about a project, an idea or a question about my code.</p>
          <ul className="ways">
            <li><Line name="mail" /><a href={`mailto:${EMAIL}`}>{EMAIL}</a><button type="button" className="icon" onClick={copy} aria-label={copied ? 'Email copied' : 'Copy the email address'}><Line name={copied ? 'check' : 'copy'} size={18} /></button></li>
            <li><Line name="phone" /><a href="tel:+919104511100">+91 91045 11100</a></li>
            <li><Brand name="LinkedIn" size={19} /><a href={LINKS.linkedin}>LinkedIn</a></li>
            <li><Brand name="GitHub" size={20} /><a href={LINKS.github}>github.com/VrajVyas11</a></li>
            <li><Line name="pin" /><span>Nadiad, Gujarat, India</span></li>
          </ul>
          <div className="stage" data-shape="plane" aria-hidden="true" />
        </div>
        <form onSubmit={send}>
          <label>Your name<input name="name" required autoComplete="name" /></label>
          <label>Message<textarea name="message" required rows={7} /></label>
          <p className="actions">
            <button className="button" value="email"><Line name="mail" size={18} />Send by email</button>
            <button className="button quiet" value="whatsapp"><Brand name="WhatsApp" />Send on WhatsApp</button>
          </p>
          <p className="aside">This opens your email app or WhatsApp with the message ready to send.</p>
        </form>
      </div>
    </section>
  );
}

/** `away` is set on every page but the home page, where the project chapters are. */
export function Footer({ away = false }: { away?: boolean }) {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <a href={away ? '/' : '#top'} className="mark"><Logo /><span>Vraj Vyas</span></a>
          <p>Junior Software Engineer at WiseDV India.</p>
          <p className="aside">Visits are counted with Vercel and Google Analytics, without advertising.</p>
          <p className="footer-icons">
            <a className="icon" href={LINKS.github} aria-label="GitHub"><Brand name="GitHub" size={20} /></a>
            <a className="icon" href={LINKS.linkedin} aria-label="LinkedIn"><Brand name="LinkedIn" size={19} /></a>
            <a className="icon" href={LINKS.leetcode} aria-label="LeetCode"><Brand name="LeetCode" size={19} /></a>
            <a className="icon" href={LINKS.whatsapp} aria-label="WhatsApp"><Brand name="WhatsApp" size={20} /></a>
          </p>
        </div>
        <nav aria-label="Projects"><h2>Projects</h2>{PROJECTS.map((p) => <a key={p.id} href={`${away ? '/' : ''}#${p.id}`}>{p.name}</a>)}</nav>
        <nav aria-label="This page"><h2>This page</h2><a href="#about">About</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#education">Education</a><a href="#contact">Contact</a></nav>
        <nav aria-label="Elsewhere"><h2>Elsewhere</h2>{away ? <a href="/">Home page</a> : <a href="/about">About Vraj Vyas</a>}<a href={LINKS.resume} target="_blank" rel="noreferrer">Resume</a><a href={LINKS.github}>GitHub</a><a href="https://www.npmjs.com/package/multilingual-purejs-ocr">npm package</a><a href={LINKS.linkedin}>LinkedIn</a></nav>
      </div>
    </footer>
  );
}
