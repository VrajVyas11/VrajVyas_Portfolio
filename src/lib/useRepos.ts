import { useEffect, useState } from 'react';
import snapshot from '../data/repos.json';

export type Repo = (typeof snapshot)[number];
const KEY = 'repos-v2';

/** Starts from the numbers saved at build time, then asks GitHub for today's. If GitHub is busy, the saved ones stay. */
export function useRepos(): Repo[] {
  const [repos, setRepos] = useState<Repo[]>(snapshot);
  useEffect(() => {
    let active = true;
    const apply = (fresh: Record<string, [number, number]>) => active && setRepos((current) =>
      current.map((repo) => (fresh[repo.fullName] ? { ...repo, stars: fresh[repo.fullName][0], forks: fresh[repo.fullName][1] } : repo)));
    (async () => {
      try {
        const cached = sessionStorage.getItem(KEY);
        if (cached) return apply(JSON.parse(cached));
      } catch { /* storage is optional */ }
      const urls = ['users/VrajVyas11/repos?per_page=100', 'repos/AI-Manga-Readers/AI_Manga_Reader'];
      const answers = await Promise.all(urls.map((url) => fetch(`https://api.github.com/${url}`).then((r) => (r.ok ? r.json() : []))));
      const fresh = Object.fromEntries(answers.flat().map((r) => [r.full_name, [r.stargazers_count, r.forks_count]]));
      if (!Object.keys(fresh).length) return;
      apply(fresh);
      try { sessionStorage.setItem(KEY, JSON.stringify(fresh)); } catch { /* storage is optional */ }
    })().catch(() => { /* offline: the saved numbers are fine */ });
    return () => { active = false; };
  }, []);
  return repos;
}
