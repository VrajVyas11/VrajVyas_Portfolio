import { useEffect, useRef } from 'react';

/** The canvas behind the page. The renderer loads after the text, and the page is complete without it. */
export default function Backdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let stop: (() => void) | null = null, active = true;
    import('../scene/scene').then(({ startScene }) => { if (active && canvas.current) stop = startScene(canvas.current); }).catch(() => { /* text and images carry the page */ });
    return () => { active = false; stop?.(); };
  }, []);
  return <canvas className="backdrop" ref={canvas} aria-hidden="true" />;
}
