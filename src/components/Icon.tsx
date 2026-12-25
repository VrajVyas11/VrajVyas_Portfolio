import brands from '../data/icons.json';

const LINES = {
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4',
  moon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z',
  menu: 'M4 7h16M4 12h16M4 17h16', close: 'M6 6l12 12M18 6 6 18', down: 'm7 10 5 5 5-5',
  mail: 'M3.5 6.5h17v11h-17zM4 7l8 6.5L20 7', pin: 'M12 21s6.5-5.7 6.5-11a6.5 6.5 0 0 0-13 0c0 5.3 6.5 11 6.5 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  phone: 'M8.5 4H5.5A1.5 1.5 0 0 0 4 5.6 15.5 15.5 0 0 0 18.4 20a1.5 1.5 0 0 0 1.6-1.5v-3l-4.2-1.5-1.7 2a12 12 0 0 1-6-6l2-1.7L8.5 4Z',
  expand: 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7', copy: 'M9 9h11v11H9zM15 9V4H4v11h5', check: 'm5 12.5 4.5 4.5L19 7.5',
  speech: 'M4 5h16v11h-8l-4.5 4v-4H4zM8 9h8M8 12h5', play: 'M4 5h16v14H4zM10 9l5 3-5 3z', insert: 'M3 7h5v10H3zM16 7h5v10h-5zM12 5v14M10 7l2-2 2 2M10 17l2 2 2-2', pulse: 'M3 12h4l2.5-6 4 12 2.5-6h5', screen: 'M3 5h18v11H3zM8 20h8M12 16v4',
};
export type LineIcon = keyof typeof LINES;

export function Line({ name, size = 20 }: { name: LineIcon; size?: number }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={LINES[name]} /></svg>;
}
export function Brand({ name, size = 18 }: { name: string; size?: number }) {
  const path = (brands as Record<string, string>)[name];
  return path ? <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d={path} /></svg> : null;
}
/** A technology with its logo, when it has one. */
export function Tech({ names }: { names: string[] }) {
  return <ul className="tech">{names.map((name) => <li key={name}><Brand name={name} />{name}</li>)}</ul>;
}
/** A letter V with one golden leg. */
export function Logo({ size = 34 }: { size?: number }) {
  return <svg className="logo" viewBox="0 0 40 40" width={size} height={size} aria-hidden="true"><rect width="40" height="40" rx="11" /><path d="M10.5 11 20 29.5" /><path d="M20 29.5 29.5 11" /></svg>;
}

export function Star({ size = 15 }: { size?: number }) {
  return <svg className="star" viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d="M12 1.8l3.1 6.7 7.3.9-5.4 5 1.4 7.2L12 18l-6.4 3.6L7 14.4l-5.4-5 7.3-.9z" /></svg>;
}
