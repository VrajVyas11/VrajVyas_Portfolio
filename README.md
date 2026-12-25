# Vraj Vyas | Portfolio

Personal portfolio of Vraj Vyas, Junior Software Engineer at WiseDV India and full stack developer.

**[View the live site](https://vrajvyasportfolio.vercel.app)** | [LinkedIn](https://www.linkedin.com/in/vraj-vyas-983249297) | [npm package](https://www.npmjs.com/package/multilingual-purejs-ocr)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/home-dark.webp">
  <img src="./docs/home-light.webp" alt="Home page with name, role and main projects beside a chess set drawn with thousands of points">
</picture>

## Overview

The site presents my work as a developer: the main projects with screenshots and technical details, open source activity, professional experience, skills and education. It is written in React and TypeScript, has no UI or 3D library, and is rendered to static HTML at build time.

## Featured projects

| Project | Description | Links | Stars |
| --- | --- | --- | --- |
| **Chess Theory** | Teaches chess openings, schedules reviews and analyses your own games | [Live](https://chesstheory.vercel.app) / [Code](https://github.com/VrajVyas11/ChessTheory) | ![Stars](https://img.shields.io/github/stars/VrajVyas11/ChessTheory?style=flat-square&label=&color=555) |
| **AI Manga Reader** | Translates manga pages and reads them aloud | [Live](https://ai-mangareader.vercel.app/) / [Code](https://github.com/AI-Manga-Readers/AI_Manga_Reader) | ![Stars](https://img.shields.io/github/stars/AI-Manga-Readers/AI_Manga_Reader?style=flat-square&label=&color=555) |
| **multilingual-purejs-ocr** | npm package that reads text in images with Node.js, without Python | [npm](https://www.npmjs.com/package/multilingual-purejs-ocr) / [Code](https://github.com/VrajVyas11/Multilingual_PureJS_Based_OCR) | ![Stars](https://img.shields.io/github/stars/VrajVyas11/Multilingual_PureJS_Based_OCR?style=flat-square&label=&color=555) |
| **PDF Manipulator** | Nine PDF tools in one application, including a full annotator | [Live](https://pdf-manipulator-gdqt.onrender.com/) / [Code](https://github.com/VrajVyas11/PDF-Manipulator) | ![Stars](https://img.shields.io/github/stars/VrajVyas11/PDF-Manipulator?style=flat-square&label=&color=555) |
| **Windows 11 in React** | A working desktop in the browser | [Live](https://react-windows-11.vercel.app/) / [Code](https://github.com/VrajVyas11/React_Windows_11) | ![Stars](https://img.shields.io/github/stars/VrajVyas11/React_Windows_11?style=flat-square&label=&color=555) |
| **AI Calories Tracker** | Mobile app that estimates calories from a photo of a meal | [Code](https://github.com/VrajVyas11/AI_Calories_Tracker) | ![Stars](https://img.shields.io/github/stars/VrajVyas11/AI_Calories_Tracker?style=flat-square&label=&color=555) |

## Features

- **Particle figures.** A single WebGL 2 canvas draws an object for each project from up to 160,000 points and morphs between them. The shapes are generated in a Web Worker, so the page stays responsive while they load.
- **OCR in the browser.** Visitors can write a word or upload an image and have it read on their own device by PaddleOCR models running in ONNX Runtime Web. The image is never uploaded.
- **Playable chess position.** A puzzle from Byrne against Fischer, 1956, that works with mouse, touch and keyboard.
- **Current statistics.** Downloads come from npm, stars and forks from GitHub. Saved figures are shown when a service is unavailable.
- **Light and dark themes.** Project screenshots switch with the theme where the project supports both.
- **Accessible and fast.** The content is readable without JavaScript, can be used with a keyboard and respects the reduced motion setting.

## Tech stack

| Area | Technology |
| --- | --- |
| Interface | React 19, TypeScript |
| Styling | Plain CSS |
| Graphics | WebGL 2, Web Workers |
| Machine learning | ONNX Runtime Web, PaddleOCR models |
| Build | Vite 7, static prerendering |
| Hosting | Vercel |

## Getting started

Requires Node.js 20.19 or later.

```bash
git clone https://github.com/VrajVyas11/VrajVyas_Portfolio.git
cd VrajVyas_Portfolio
npm install
npm run dev
```

The site is then available at `http://localhost:5173`.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Check types, build and prerender the site into `dist` |
| `npm run preview` | Serve the finished build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check types without building |
| `npm run repos` | Refresh the saved repository data from GitHub |

## Project structure

```text
public/          Screenshots, OCR models and resume
scripts/         Prerendering and data scripts
src/
  components/    Header, project gallery, download chart and chess puzzle
  data/          Projects, links and saved statistics
  lib/           OCR worker, GitHub and npm data
  scene/         WebGL renderer and particle shapes
  sections/      Sections of the page
```

To update the content, start with [`src/data/projects.ts`](./src/data/projects.ts) for the projects and [`src/sections/About.tsx`](./src/sections/About.tsx) for experience, skills and education.

## License

Released under the MIT License.

## Contact

Vraj Vyas, [vyasvraj92@gmail.com](mailto:vyasvraj92@gmail.com)
