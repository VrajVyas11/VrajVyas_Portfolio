# Vraj Vyas, portfolio

The source of [vrajvyasportfolio.vercel.app](https://vrajvyasportfolio.vercel.app).

![The first screen: name, role, projects and a chess set drawn with points](./public/og.png)

## What is in it

- **Point sculptures.** One WebGL canvas sits behind the page and draws an object for each project from up to 160,000 points. They change into each other and can be turned by dragging. There is no 3D library; see [`src/scene`](./src/scene).
- **Live numbers.** Weekly downloads of [multilingual-purejs-ocr](https://www.npmjs.com/package/multilingual-purejs-ocr) come from npm, stars and forks from GitHub. If a service does not answer, the numbers saved with the page are shown.
- **OCR demo.** Write a word or upload a photo and PaddleOCR models read it on the device. ONNX Runtime runs in a worker, so the page stays responsive; see [`src/lib/ocr.worker.ts`](./src/lib/ocr.worker.ts).
- **Playable chess position** from Byrne against Fischer, 1956, with mouse, touch and keyboard.
- Light by default with a dark theme. The page is rendered to HTML at build time, so the content is there without JavaScript, and it respects reduced motion.

## Built with

React 19, TypeScript, Vite, plain CSS, WebGL 2 and ONNX Runtime Web.

## Run it

Needs Node 20.19 or newer.

```bash
git clone https://github.com/VrajVyas11/VrajVyas_Portfolio.git
cd VrajVyas_Portfolio
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run build` | Checks types, builds and writes the finished page into `dist` |
| `npm run preview` | Serves `dist` |
| `npm run lint` | Runs ESLint |
| `npm run repos` | Updates the saved repository list from GitHub |

## Where to change things

| Content | File |
| --- | --- |
| Main projects | [`src/data/projects.ts`](./src/data/projects.ts) |
| OCR demo | [`src/sections/Reader.tsx`](./src/sections/Reader.tsx) |
| About, experience, skills, education | [`src/sections/About.tsx`](./src/sections/About.tsx) |
| Email and profile links | [`src/data/links.ts`](./src/data/links.ts) |
| Resume | [`public/VrajVyasResume.pdf`](./public/VrajVyasResume.pdf) |

The first version of the site is kept in [`archive`](./archive).
