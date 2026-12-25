import { useEffect, useMemo, useState } from 'react';
import saved from '../data/downloads.json';

const DAY = 86_400_000, KEY = 'downloads-v1';
export interface Week { from: Date; to: Date; count: number }
export interface Downloads { weeks: Week[]; total: number; last: number; peak: Week; /** Total of the last 13 weeks. */ quarter: number; /** Latest weeks in a row with at least 1,000. */ streak: number }

/** Seven-day totals counted back from the newest day, the same way npm draws its own chart. */
function summarise({ start, days }: typeof saved): Downloads {
  const first = Date.parse(start), weeks: Week[] = [];
  for (let end = days.length; end >= 7; end -= 7) {
    weeks.unshift({ from: new Date(first + (end - 7) * DAY), to: new Date(first + (end - 1) * DAY), count: days.slice(end - 7, end).reduce((a, b) => a + b, 0) });
  }
  const quiet = [...weeks].reverse().findIndex((w) => w.count < 1000);
  return { weeks, quarter: weeks.slice(-13).reduce((sum, w) => sum + w.count, 0), streak: quiet < 0 ? weeks.length : quiet, total: days.reduce((a, b) => a + b, 0), last: weeks[weeks.length - 1].count, peak: weeks.reduce((a, b) => (b.count > a.count ? b : a)) };
}

/** Starts from the history saved with the page, then asks npm for the days since. */
export function useDownloads(): Downloads {
  const [history, setHistory] = useState(saved);
  useEffect(() => {
    let active = true;
    const add = (recent: { day: string; downloads: number }[]) => {
      // npm reports a day as zero until it has counted it.
      while (recent.length && !recent[recent.length - 1].downloads) recent.pop();
      if (!active || !recent.length) return;
      const offset = Math.round((Date.parse(recent[0].day) - Date.parse(saved.start)) / DAY);
      if (offset >= 0 && offset <= saved.days.length && offset + recent.length >= saved.days.length) setHistory({ start: saved.start, days: [...saved.days.slice(0, offset), ...recent.map((d) => d.downloads)] });
    };
    (async () => {
      try {
        const cached = sessionStorage.getItem(KEY);
        if (cached) return add(JSON.parse(cached));
      } catch { /* storage is optional */ }
      const from = new Date(Date.parse(saved.start) + (saved.days.length - 7) * DAY).toISOString().slice(0, 10), to = new Date().toISOString().slice(0, 10);
      const answer = await fetch(`https://api.npmjs.org/downloads/range/${from}:${to}/multilingual-purejs-ocr`);
      if (!answer.ok) return;
      const { downloads } = await answer.json();
      try { sessionStorage.setItem(KEY, JSON.stringify(downloads)); } catch { /* storage is optional */ }
      add(downloads);
    })().catch(() => { /* offline: the saved history is fine */ });
    return () => { active = false; };
  }, []);
  return useMemo(() => summarise(history), [history]);
}

export const number = (value: number) => value.toLocaleString('en-US');
/** 38,824 becomes 38,800+ */
export const about = (value: number) => `${number(Math.floor(value / 100) * 100)}+`;
