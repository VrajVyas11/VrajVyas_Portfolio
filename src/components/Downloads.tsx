import { useState, type KeyboardEvent, type PointerEvent } from 'react';
import { number, type Downloads } from '../lib/useDownloads';

const day = (date: Date, year = false) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC', ...(year && { year: 'numeric' }) });
/** The line and the area under it, on a field of 1000 by 100. */
function shape(counts: number[], top: number) {
  const points = counts.map((count, i) => `${((i / (counts.length - 1)) * 1000).toFixed(1)} ${(100 - (count / top) * 100).toFixed(2)}`);
  return { line: `M${points.join('L')}`, area: `M${points.join('L')}L1000 100L0 100Z` };
}

export function Spark({ data }: { data: Downloads }) {
  const { line, area } = shape(data.weeks.map((w) => w.count), data.peak.count * 1.08);
  return <svg className="spark" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path className="area" d={area} /><path className="line" d={line} /></svg>;
}

export function DownloadChart({ data }: { data: Downloads }) {
  const { weeks, peak, last, total } = data;
  const [at, setAt] = useState<number | null>(null);
  const top = Math.ceil((peak.count * 1.12) / 500) * 500, peakAt = weeks.indexOf(peak), end = weeks.length - 1;
  const { line, area } = shape(weeks.map((w) => w.count), top);
  const x = (i: number) => `${(i / end) * 100}%`, y = (count: number) => `${100 - (count / top) * 100}%`;
  const ticks = Array.from({ length: top / 500 + 1 }, (_, i) => i * 500);
  // One label where each third month begins.
  const months = weeks.flatMap((w, i) => (i && w.from.getUTCMonth() !== weeks[i - 1].from.getUTCMonth() && w.from.getUTCMonth() % 3 === 0 && i < end - 2 ? [{ i, text: w.from.toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }) }] : []));
  const point = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setAt(Math.min(end, Math.max(0, Math.round(((event.clientX - box.left) / box.width) * end))));
  };
  const key = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    setAt(Math.min(end, Math.max(0, (at ?? end) + step)));
  };
  return (
    <figure className="downloads">
      <figcaption><h3>Downloads per week</h3><p><strong>{number(total)}</strong> since October 2025</p></figcaption>
      <div className="plot">
        {ticks.map((tick) => <span key={tick} className="tick" style={{ top: y(tick) }}><i>{number(tick)}</i></span>)}
        <div className="field" tabIndex={0} role="img" aria-label={`Weekly downloads from npm. They grew from fewer than 100 a week in early 2026 to ${number(peak.count)} in the busiest week. Last week there were ${number(last)}. Use the left and right arrow keys to read each week.`}
          onPointerMove={point} onPointerDown={point} onPointerLeave={() => setAt(null)} onKeyDown={key} onBlur={() => setAt(null)}>
          <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path className="area" d={area} /><path className="line" d={line} /></svg>
          <span className="dot" style={{ left: x(peakAt), top: y(peak.count) }} /><span className="dot" style={{ left: x(end), top: y(last) }} />
          {at === null
            ? <span className="note" style={{ left: x(peakAt), top: y(peak.count) }}><strong>{number(peak.count)}</strong> busiest week, {day(peak.from)} to {day(peak.to)}</span>
            : <><span className="cross" style={{ left: x(at) }} /><span className="dot" style={{ left: x(at), top: y(weeks[at].count) }} /></>}
        </div>
        {months.map((m) => <span key={m.i} className="month" style={{ left: x(m.i) }}>{m.text}</span>)}
        {at !== null && <p className="tip" aria-live="polite" style={{ left: `clamp(80px, ${x(at)}, calc(100% - 80px))` }}><strong>{number(weeks[at].count)}</strong>{day(weeks[at].from)} to {day(weeks[at].to, true)}</p>}
      </div>
    </figure>
  );
}
