import { useCallback, useEffect, useRef, useState, type DragEvent, type PointerEvent as ReactPointerEvent } from 'react';
import saved from '../data/demo.json';
import { readImage, type ReadResult } from '../lib/ocr';

type Source = 'demo' | 'write' | 'photo';
type Stage = 'empty' | 'drawn' | 'loading' | 'reading' | 'done' | 'error';
interface Point { x: number; y: number }

const WIDTH = 960, HEIGHT = 416; // Both divide by 32, which the detector needs.

/** The result for the demo picture, read once with the same models and kept with the page, so nothing has to load first. */
function savedResult(): ReadResult {
  const map = new Float32Array(WIDTH * HEIGHT), columns = WIDTH / 8;
  for (let y = 0; y < HEIGHT; y++) for (let x = 0; x < WIDTH; x++) map[y * WIDTH + x] = Number(saved.map[(y >> 3) * columns + (x >> 3)] ?? 0) / 9;
  return { ...saved, width: WIDTH, height: HEIGHT, map, findMs: 0, readMs: 0 } as ReadResult;
}

const describe = (result: ReadResult) => {
  if (!result.lines.length) return 'No text was recognised with enough confidence. Larger, separated letters work best.';
  const letters = result.lines.flatMap((line) => line.letters).filter((l) => l.char.trim());
  const weakest = letters.reduce((a, b) => (b.confidence < a.confidence ? b : a));
  const time = Math.round(result.findMs + result.readMs);
  const total = new Set(result.lines.map((line) => line.row)).size;
  const count = total === 1 ? 'one line' : `${total} lines`;
  const doubt = weakest.confidence > 0.97
    ? 'Every character scored above 97% confidence.'
    : `Lowest confidence: “${weakest.char}” at ${Math.round(weakest.confidence * 100)}%.`;
  return `Read ${letters.length} characters on ${count} in ${(time / 1000).toFixed(1)} seconds, on your device. ${doubt}`;
};

/** Prints the detector's probability map as halftone dots, then outlines the lines it found. */
function drawFindings(canvas: HTMLCanvasElement, result: ReadResult) {
  const c = canvas.getContext('2d')!;
  const colour = getComputedStyle(canvas).getPropertyValue('--mark');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const started = performance.now();
  let frame = 0;
  const cell = 9;
  const draw = (now: number) => {
    const t = still ? 1 : Math.min(1, (now - started) / 900);
    c.clearRect(0, 0, WIDTH, HEIGHT);
    c.fillStyle = c.strokeStyle = colour;
    const front = t * (WIDTH + 160);
    c.beginPath();
    for (let row = 0, y = cell / 2; y < HEIGHT; y += cell / 2, row++) {
      for (let x = row % 2 ? cell : cell / 2; x < WIDTH; x += cell) {
        const p = result.map[(y | 0) * WIDTH + (x | 0)];
        const r = p * cell * 0.36 * Math.max(0, Math.min(1, (front - x) / 160));
        if (r > 0.4) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); }
      }
    }
    c.globalAlpha = 0.55; c.fill(); c.globalAlpha = 1;
    c.lineWidth = 3;
    for (const { box } of result.lines) if (front > box.x + box.w) c.strokeRect(box.x, box.y, box.w, box.h);
    if (t < 1) frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(frame);
}

type Letter = ReadResult['lines'][number]['letters'][number];
/** Splits the letters of a row into words, so that a narrow column never breaks a word in half. */
function words(row: { letters: Letter[] }[]): Letter[][] {
  return row.flatMap((line) => line.letters.reduce<Letter[][]>((list, letter) => {
    if (letter.char.trim()) list[list.length - 1].push(letter); else list.push([]);
    return list;
  }, [[]])).filter((word) => word.length);
}

export default function Reader() {
  const paper = useRef<HTMLCanvasElement>(null);
  const marks = useRef<HTMLCanvasElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const pen = useRef<{ last: Point; width: number; time: number } | null>(null);
  const timer = useRef(0);
  const run = useRef(0);
  const loaded = useRef(false);
  const busy = useRef(false);
  const again = useRef(false);
  const stopMarks = useRef<() => void>(() => {});
  const box = useRef<HTMLDivElement>(null);
  const [source, setSource] = useState<Source>('demo');
  const [stage, setStage] = useState<Stage>('done');
  const [fromSaved, setFromSaved] = useState(true);
  const [progress, setProgress] = useState(0);
  // Ink is shown light on dark; a photo keeps its own colours.
  const [photo, setPhoto] = useState(true);
  const [result, setResult] = useState<ReadResult | null>(null);

  const context = () => paper.current!.getContext('2d', { willReadFrequently: true })!;
  const wipeMarks = () => { stopMarks.current(); marks.current!.getContext('2d')!.clearRect(0, 0, WIDTH, HEIGHT); };
  const wipe = useCallback(() => {
    const c = context();
    c.fillStyle = '#fff';
    c.fillRect(0, 0, WIDTH, HEIGHT);
    wipeMarks();
    clearTimeout(timer.current);
    run.current++;
    setResult(null);
    setPhoto(false);
  }, []);
  const demo = useCallback(async () => {
    const picture = new Image();
    picture.src = '/ocr/demo.webp';
    await picture.decode();
    wipe();
    setPhoto(true); setSource('demo');
    context().drawImage(picture, 0, 0, WIDTH, HEIGHT);
    const answer = savedResult();
    setResult(answer); setFromSaved(true); setStage('done');
    stopMarks.current = drawFindings(marks.current!, answer);
  }, [wipe]);
  useEffect(() => {
    // The findings are drawn when the picture comes into view, not before.
    const watch = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { watch.disconnect(); demo().catch(() => setStage('error')); } }, { threshold: 0.3 });
    watch.observe(box.current!);
    return () => { watch.disconnect(); clearTimeout(timer.current); stopMarks.current(); };
  }, [demo]);

  const read = useCallback(async () => {
    // One picture at a time. If something was added meanwhile, read once more at the end.
    if (busy.current) { again.current = true; return; }
    busy.current = true;
    const id = ++run.current;
    wipeMarks();
    setResult(null);
    setStage(loaded.current ? 'reading' : 'loading');
    try {
      const answer = await readImage(context().getImageData(0, 0, WIDTH, HEIGHT), (value) => {
        if (value === 'ready') { loaded.current = true; setStage((s) => (s === 'loading' ? 'reading' : s)); } else setProgress(value);
      });
      if (id === run.current) {
        setResult(answer);
        setFromSaved(false);
        setStage('done');
        stopMarks.current();
        stopMarks.current = drawFindings(marks.current!, answer);
      }
    } catch {
      if (id === run.current) setStage('error');
    }
    busy.current = false;
    if (again.current) { again.current = false; read(); }
  }, []);

  const changed = useCallback((now = false) => {
    setStage((s) => (s === 'loading' ? s : 'drawn'));
    clearTimeout(timer.current);
    // After the first download it reads by itself, as soon as the pen rests.
    if (loaded.current || now) timer.current = window.setTimeout(read, now ? 0 : 650);
  }, [read]);

  const at = (event: ReactPointerEvent): Point => {
    const rect = paper.current!.getBoundingClientRect();
    return { x: ((event.clientX - rect.left) / rect.width) * WIDTH, y: ((event.clientY - rect.top) / rect.height) * HEIGHT };
  };
  const down = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (event.button || source !== 'write') return;
    event.currentTarget.setPointerCapture(event.pointerId);
    clearTimeout(timer.current);
    if (result) { wipeMarks(); setResult(null); run.current++; }
    const point = at(event);
    pen.current = { last: point, width: 9, time: event.timeStamp };
    const c = context();
    c.fillStyle = '#0a0a0a';
    c.beginPath(); c.arc(point.x, point.y, 4.5, 0, 7); c.fill();
  };
  const move = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!pen.current) return;
    const c = context();
    const point = at(event);
    const { last, width, time } = pen.current;
    const speed = Math.hypot(point.x - last.x, point.y - last.y) / Math.max(1, event.timeStamp - time);
    const next = width + (Math.max(6, 10 - speed * 1.4) - width) * 0.3;
    c.strokeStyle = '#0a0a0a';
    c.lineCap = 'round';
    c.lineWidth = next;
    c.beginPath(); c.moveTo(last.x, last.y); c.lineTo(point.x, point.y); c.stroke();
    pen.current = { last: point, width: next, time: event.timeStamp };
  };
  const up = () => { if (pen.current) { pen.current = null; changed(); } };

  const place = async (blob: Blob) => {
    const bitmap = await createImageBitmap(blob).catch(() => null);
    if (!bitmap) { setStage('error'); return; }
    wipe();
    setPhoto(true); setSource('photo');
    const scale = Math.min(WIDTH / bitmap.width, HEIGHT / bitmap.height);
    const w = bitmap.width * scale, h = bitmap.height * scale;
    const c = context();
    // Fill the space beside the photo with the colour of the panel.
    c.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--raised');
    c.fillRect(0, 0, WIDTH, HEIGHT);
    c.imageSmoothingQuality = 'high';
    c.drawImage(bitmap, (WIDTH - w) / 2, (HEIGHT - h) / 2, w, h);
    changed(true);
  };
  const drop = (event: DragEvent) => {
    event.preventDefault();
    const picture = [...event.dataTransfer.files].find((f) => f.type.startsWith('image/'));
    if (picture) place(picture);
  };
  const write = () => { wipe(); setSource('write'); setStage('empty'); };

  const rows = [...new Set(result?.lines.map((line) => line.row))].map((row) => result!.lines.filter((line) => line.row === row));
  const working = stage === 'loading' || stage === 'reading';
  const status = {
    empty: 'Write a word in the box with your mouse, finger or pen.',
    drawn: loaded.current ? 'Reads automatically when you stop writing.' : 'Press Read to download the models, about 15 MB, and start.',
    loading: `Downloading the models, ${Math.round(progress * 100)}%`,
    reading: 'Reading',
    done: fromSaved ? 'This result was saved earlier. Press Read to run the models on your own device, a one-time download of about 15 MB.' : result ? describe(result) : '',
    error: 'The image could not be read. Check your connection and press Read again.',
  }[stage];

  return (
    <div className="ocr" role="group" id="ocr-demo" aria-labelledby="ocr-title">
      <div className="ocr-head">
        <div>
          <h3 id="ocr-title">Try it on a picture</h3>
          <p>The package runs in Node.js. Here the same kind of models run in your browser, so no picture leaves your device.</p>
        </div>
        <div className="segments" role="group" aria-label="Picture to read">
          <button type="button" aria-pressed={source === 'demo'} onClick={() => demo()} disabled={working}>Demo picture</button>
          <button type="button" aria-pressed={source === 'write'} onClick={write} disabled={working}>Write</button>
          <button type="button" aria-pressed={source === 'photo'} onClick={() => file.current!.click()} disabled={working}>Upload a photo</button>
          <input ref={file} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) place(f); e.target.value = ''; }} />
        </div>
      </div>
      <div className="ocr-body">
        <div ref={box} className={`pad ${photo ? 'photo' : ''} ${source}`} onDragOver={(e) => e.preventDefault()} onDrop={drop}>
          <canvas ref={paper} className="pad-paper" width={WIDTH} height={HEIGHT} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            role="img" aria-label={source === 'demo' ? 'Demo picture: a boarding pass' : 'The picture to read'} />
          <canvas ref={marks} className="pad-marks" width={WIDTH} height={HEIGHT} aria-hidden="true" />
          {stage === 'empty' && <p className="pad-hint" aria-hidden="true">Write a word here</p>}
          {stage === 'loading' && <span className="pad-progress" style={{ transform: `scaleX(${progress})` }} />}
          {stage === 'reading' && <span className="pad-scan" />}
        </div>
        <div className="result">
          <h4>Recognised text</h4>
          <div className={`lines ${rows.length > 4 ? 'long' : ''}`} aria-live="polite">
          {rows.map((row, i) => (
            <p key={i} className="read-line" aria-label={row.map((line) => line.letters.map((l) => l.char).join('')).join(' ')}>
              {words(row).map((word, w) => (
                <span key={w} className="word" aria-hidden="true">
                  {word.map((letter, j) => (
                    <span key={j} title={`${Math.round(letter.confidence * 100)}% confidence`}
                      style={{ opacity: 0.35 + 0.65 * Math.max(0, (letter.confidence - 0.35) / 0.65), animationDelay: `${250 + w * 60 + j * 18 + i * 120}ms` }}>
                      {letter.char}
                    </span>
                  ))}
                </span>
              ))}
            </p>
          ))}
          </div>
          <p className="aside">{status}</p>
          <p className="actions">
            <button type="button" className="button" onClick={() => read()} disabled={working || stage === 'empty'}>{working ? 'Reading' : 'Read'}</button>
            {source === 'write' && <button type="button" className="button quiet" onClick={write} disabled={working || stage === 'empty'}>Clear</button>}
          </p>
        </div>
      </div>
    </div>
  );
}
