// Saves a snapshot of the public repositories. The page shows it at once and refreshes the numbers in the browser.
import { writeFileSync } from 'node:fs';

const get = async (url) => {
  const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.json();
};
const own = await get('https://api.github.com/users/VrajVyas11/repos?per_page=100&sort=pushed');
const manga = await get('https://api.github.com/repos/AI-Manga-Readers/AI_Manga_Reader');
// Not shown on the page. Only its stars and forks count, under the name "Other".
const UNNAMED = 'LabManagementSystem';
const repos = [manga, ...own]
  .filter((repo) => !repo.fork && repo.name !== 'VrajVyas11')
  .map((repo) => ({
    name: repo.name,
    fullName: repo.full_name,
    description: repo.description?.trim() ?? '',
    language: repo.language ?? 'Other',
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    homepage: repo.homepage || '',
    created: repo.created_at.slice(0, 10),
    pushed: repo.pushed_at.slice(0, 10),
  }))
  .map((repo) => (repo.name === UNNAMED ? { ...repo, name: 'Other', fullName: 'Other', description: '', language: 'Other', homepage: '' } : repo));
writeFileSync(new URL('../src/data/repos.json', import.meta.url), JSON.stringify(repos, null, 1));
console.log(`${repos.length} repositories saved`);
