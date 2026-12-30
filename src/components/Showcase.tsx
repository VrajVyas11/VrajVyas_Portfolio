import { useRef, useState } from 'react';
import type { View } from '../data/projects';
import { Line } from './Icon';

/** A picture that follows the theme of the page when the app has both. */
export function Picture({ view, size, thumb }: { view: View; size: [number, number]; thumb?: boolean }) {
  const [width, height] = size, common = { width, height, alt: thumb ? '' : view.alt, loading: 'lazy' as const };
  const file = (tag: string) => `/work/${thumb ? 'small/' : ''}${view.src}${tag}.webp`;
  // People who asked their device for less motion get the still picture.
  if (view.moving && !thumb) return <picture><source media="(prefers-reduced-motion: reduce)" srcSet={file('')} /><img src={file('-moving')} {...common} /></picture>;
  if (!view.light) return <img src={file('')} {...common} />;
  return <><img className="on-dark" src={file('-dark')} {...common} /><img className="on-light" src={file('-light')} {...common} /></>;
}

interface Props { name: string; views: View[]; size: [number, number]; layout: 'side' | 'top' }
export default function Showcase({ name, views, size, layout }: Props) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const view = views[index];
  return (
    <div className={`showcase ${layout}`}>
      <figure>
        <button type="button" className="frame" style={{ aspectRatio: `${size[0]} / ${size[1]}` }} onClick={() => dialog.current?.showModal()} aria-label={`Enlarge the picture: ${view.name}`}>
          <Picture key={view.src} view={view} size={size} /><i><Line name="expand" size={18} /></i>
        </button>
        <figcaption aria-live="polite"><strong>{view.name}</strong> {view.text}</figcaption>
      </figure>
      <div className="show-list" role="group" aria-label={`Pictures of ${name}`}>
        {views.map((v, i) => (
          <button key={v.src} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
            <Picture view={v} size={size} thumb /><span>{v.name}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="large" aria-label={view.name} onClick={() => dialog.current?.close()}>
        <button type="button" className="icon" aria-label="Close"><Line name="close" /></button>
        <Picture view={view} size={size} />
      </dialog>
    </div>
  );
}

export function Phones({ views, size, framed }: { views: View[]; size: [number, number]; framed?: boolean }) {
  return (
    <ul className={`phones ${framed ? 'framed' : ''}`}>
      {views.map((v) => <li key={v.src}><Picture view={v} size={size} /><h3>{v.name}</h3><p>{v.text}</p></li>)}
    </ul>
  );
}
