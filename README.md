# Vraj Vyas | Portfolio

Portfolio of Vraj Vyas, full stack software developer from Nadiad, Gujarat, and Junior Software Engineer at WiseDV India.

**[vrajvyas.vercel.app](https://vrajvyas.vercel.app)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/home-dark.webp">
  <img src="./docs/home-light.webp" alt="Home page with name, role and main projects beside a chess set drawn with particles">
</picture>

## Contents

- [Overview](#overview)
- [Sections of the site](#sections-of-the-site)
  - [Home](#home)
  - [GitHub stars](#github-stars)
  - [PDF Manipulator](#pdf-manipulator)
  - [AI Manga Reader](#ai-manga-reader)
  - [Chess Theory](#chess-theory)
  - [multilingual-purejs-ocr](#multilingual-purejs-ocr)
  - [AI Calories Tracker](#ai-calories-tracker)
  - [Windows 11 in React](#windows-11-in-react)
  - [More on GitHub](#more-on-github)
  - [About me](#about-me)
  - [Experience](#experience)
  - [Skills](#skills)
  - [Education](#education)
  - [Contact](#contact)
- [Mobile](#mobile)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Updating the content](#updating-the-content)
- [Deployment](#deployment)
- [License](#license)

## Overview

A single page that presents my main projects, open source work, professional experience, skills and education. It is written in React and TypeScript without a UI or 3D library. Every project has its own particle figure, drawn with WebGL, and the page is rendered to static HTML at build time.

The pictures below follow the theme of your GitHub account, just as the site has a light and a dark theme.

| Project | Description | Links | Stars |
| --- | --- | --- | --- |
| [PDF Manipulator](#pdf-manipulator) | Nine PDF tools that run in the browser | [Live](https://pdfmanipulator.vercel.app) / [Code](https://github.com/VrajVyas11/PDF-Manipulator) | ![Stars](https://img.shields.io/github/stars/VrajVyas11/PDF-Manipulator?style=flat-square&label=stars&color=555) |
| [AI Manga Reader](#ai-manga-reader) | Translates manga pages and reads them aloud | [Live](https://ai-mangareader.vercel.app/) / [Code](https://github.com/AI-Manga-Readers/AI_Manga_Reader) | ![Stars](https://img.shields.io/github/stars/AI-Manga-Readers/AI_Manga_Reader?style=flat-square&label=stars&color=555) |
| [Chess Theory](#chess-theory) | Chess openings, spaced repetition and game review | [Live](https://chesstheory.vercel.app) / [Code](https://github.com/VrajVyas11/ChessTheory) | ![Stars](https://img.shields.io/github/stars/VrajVyas11/ChessTheory?style=flat-square&label=stars&color=555) |
| [multilingual-purejs-ocr](#multilingual-purejs-ocr) | Text recognition for Node.js, without Python | [npm](https://www.npmjs.com/package/multilingual-purejs-ocr) / [Code](https://github.com/VrajVyas11/Multilingual_PureJS_Based_OCR) | ![Stars](https://img.shields.io/github/stars/VrajVyas11/Multilingual_PureJS_Based_OCR?style=flat-square&label=stars&color=555) |
| [AI Calories Tracker](#ai-calories-tracker) | Calories and nutrients from a photo of a meal | [Code](https://github.com/VrajVyas11/AI_Calories_Tracker) | ![Stars](https://img.shields.io/github/stars/VrajVyas11/AI_Calories_Tracker?style=flat-square&label=stars&color=555) |
| [Windows 11 in React](#windows-11-in-react) | A working desktop in the browser | [Live](https://react-windows-11.vercel.app/) / [Code](https://github.com/VrajVyas11/React_Windows_11) | ![Stars](https://img.shields.io/github/stars/VrajVyas11/React_Windows_11?style=flat-square&label=stars&color=555) |

## Sections of the site

### Home

Name, current role and the five main projects. The figure on the right starts as a laptop and changes into the figure of each project in turn. Pointing at a project in the list shows its figure, and the figure can be turned by dragging. The picture at the top of this page shows this section.

### GitHub stars

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/stars-dark.webp">
  <img src="./docs/stars-light.webp" alt="154 stars on GitHub, npm downloads and users of AI Manga Reader">
</picture>

One star for every star my repositories have received, and how they are divided between the projects. Pointing at a project highlights its share. Below are the download figures of the npm package and the usage of AI Manga Reader.

### PDF Manipulator

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/pdf-dark.webp">
  <img src="./docs/pdf-light.webp" alt="PDF Manipulator with a headline being changed in the editor">
</picture>

Nine PDF tools in one web app: edit, annotate, merge, split, compress, add pages, extract images, convert images to PDF and convert Word to PDF. The app was rebuilt in December 2026 and now runs completely in the browser, so files are never uploaded.

- The editor changes the real text of a PDF, with an engine of about 4,900 lines written for it
- Signatures, pictures, links, find and replace, and pages that can be moved, turned or removed
- The annotator has highlights, shapes, comments and redaction that takes the text out of the file
- The Word converter keeps tables, footnotes and page numbers, and the text stays selectable

**Built with** Next.js, React, JavaScript, Tailwind CSS, PDFium as WebAssembly, PDF.js and pdf-lib.<br>
**Links** [Live app](https://pdfmanipulator.vercel.app) / [Source code](https://github.com/VrajVyas11/PDF-Manipulator)

The app on a phone:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/pdf-phones-dark.webp">
  <img src="./docs/pdf-phones-light.webp" alt="Five screens of PDF Manipulator on a phone">
</picture>

### AI Manga Reader

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/manga-dark.webp">
  <img src="./docs/manga-light.webp" alt="AI Manga Reader with a translated page">
</picture>

Read new manga chapters in your own language on the day they come out. The app finds the text on a page, translates it and places it over the original artwork. It can also read a page aloud.

I paused development in October 2025 because of copyright concerns about MangaDex, where the chapters come from. The app and its code are still online.

- 5,300 users in its first three weeks of analytics
- Puts speech bubbles in reading order and joins split sentences before translation
- Every line keeps its position, so the translation lands on the right bubble
- Reading history, bookmarks and favourites in one library

**Built with** Next.js, React, TypeScript, Tailwind CSS, TanStack Query and ONNX Runtime.<br>
**Links** [Live app](https://ai-mangareader.vercel.app/) / [Source code](https://github.com/AI-Manga-Readers/AI_Manga_Reader)

The app on a phone:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/manga-phones-dark.webp">
  <img src="./docs/manga-phones-light.webp" alt="Five screens of AI Manga Reader on a phone">
</picture>

### Chess Theory

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/chess-dark.webp">
  <img src="./docs/chess-light.webp" alt="Chess Theory with a game review">
</picture>

A free app that teaches chess openings, helps you remember them and reviews your own games.

- 74 openings, more than 19,000 lines in four levels and more than 4,000 puzzles from real games
- Reviews games from Chess.com and Lichess, rates every move and explains it in plain words
- Stockfish 19 runs in the browser as WebAssembly, so analysis needs no server
- The FSRS algorithm decides when each move should be repeated
- Works without an account and without a connection

**Built with** React, TypeScript, Vite, Zustand, WebAssembly and Vitest.<br>
**Links** [Live app](https://chesstheory.vercel.app) / [Source code](https://github.com/VrajVyas11/ChessTheory)

The app on a phone:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/chess-phones-dark.webp">
  <img src="./docs/chess-phones-light.webp" alt="Five screens of Chess Theory on a phone">
</picture>

The section ends with a position from Donald Byrne against Bobby Fischer, New York 1956. Visitors can look for the best move with the mouse, by touch or with the keyboard.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/chess-puzzle-dark.webp">
  <img src="./docs/chess-puzzle-light.webp" alt="Playable chess position">
</picture>

### multilingual-purejs-ocr

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/ocr-dark.webp">
  <img src="./docs/ocr-light.webp" alt="multilingual-purejs-ocr with weekly downloads and a code example">
</picture>

An npm package that reads the text in an image. PaddleOCR is normally used from Python. This package runs its models in Node.js, so a JavaScript project can read an image after one install.

```bash
npm install multilingual-purejs-ocr
```

- More than 39,900 downloads since October 2025, with 1,567 in the busiest week
- Five language models: English, Chinese, Japanese, Korean and one for languages in the Latin script
- Groups lines into paragraphs, with a position and a confidence for each
- Accepts custom ONNX models, thresholds and thread settings

**Built with** Node.js, JavaScript, ONNX Runtime and OpenCV.<br>
**Links** [npm](https://www.npmjs.com/package/multilingual-purejs-ocr) / [Source code](https://github.com/VrajVyas11/Multilingual_PureJS_Based_OCR)

The section includes a demo that runs in the browser. Visitors can use the sample picture, write a word or upload a photo. The image never leaves their device.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/ocr-demo-dark.webp">
  <img src="./docs/ocr-demo-light.webp" alt="OCR demo with a boarding pass and the recognised text">
</picture>

### AI Calories Tracker

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/calories-dark.webp">
  <img src="./docs/calories-light.webp" alt="AI Calories Tracker with five screens">
</picture>

A mobile app that turns a photo of a meal into calories, protein, carbohydrates and fat. It recognises the food, looks up each item in the USDA database and estimates the portion, which can be adjusted before the meal is saved.

**Built with** Flutter, Dart and Supabase, for Android.<br>
**Links** [Source code](https://github.com/VrajVyas11/AI_Calories_Tracker)

### Windows 11 in React

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/windows-dark.webp">
  <img src="./docs/windows-light.webp" alt="Windows 11 in React with the Start menu open">
</picture>

The Windows 11 desktop rebuilt in React, with windows that can be dragged, stacked and closed.

- Lock screen, Start menu, search, taskbar and a right-click menu
- Eight apps on the desktop, among them VS Code, a terminal, a browser and a drawing board
- Dragging is written from scratch without a library

**Built with** React, JavaScript, Tailwind CSS, Framer Motion and Vite.<br>
**Links** [Live app](https://react-windows-11.vercel.app/) / [Source code](https://github.com/VrajVyas11/React_Windows_11)

### More on GitHub

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/more-dark.webp">
  <img src="./docs/more-light.webp" alt="Six smaller projects from GitHub">
</picture>

Six smaller projects with pictures, and a button that lists the remaining repositories with their stars.

### About me

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/about-dark.webp">
  <img src="./docs/about-light.webp" alt="About me with a portrait drawn with particles">
</picture>

A short introduction, my location and languages, and links to the contact form and the resume. The portrait is drawn with particles as well.

### Experience

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/experience-dark.webp">
  <img src="./docs/experience-light.webp" alt="Experience at WiseDV India and CodeEwing">
</picture>

| Position | Company | Period |
| --- | --- | --- |
| Junior Software Engineer | WiseDV India | Since 20 April 2026 |
| Intern | WiseDV India | 7 December 2025 to 20 April 2026 |
| Software development intern | CodeEwing Pvt. Ltd., Vadodara | December 2023 to April 2024 |

### Skills

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/skills-dark.webp">
  <img src="./docs/skills-light.webp" alt="Skills in six groups">
</picture>

| Area | Technologies |
| --- | --- |
| Front end | React, Next.js, Tailwind CSS, Redux, Zustand, TanStack Query, Bootstrap, shadcn/ui |
| Back end | Node.js, Express.js, .NET, Spring, Spring Boot, PHP, GraphQL |
| Databases | MongoDB, PostgreSQL, MySQL, SQLite, MariaDB, Prisma, Redis, Supabase, Firebase, Appwrite |
| Languages | JavaScript, TypeScript, HTML5, CSS3, Python, Java, C++, Dart |
| Mobile | React Native, Flutter, Android, PWA |
| Tools | Docker, Linux, Git, GitHub, GitHub Actions, Vite, Webpack, Postman, npm |

### Education

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/education-dark.webp">
  <img src="./docs/education-light.webp" alt="Education from school to the master degree">
</picture>

| Qualification | Institution | Period |
| --- | --- | --- |
| Master of Computer Applications | Maharaja Sayajirao University, Vadodara | 2024 to April 2026 |
| Bachelor of Computer Applications | Dharmsinh Desai University, Nadiad | April 2024 |
| Higher Secondary Certificate | Sharda Mandir Day School | May 2021 |
| Secondary School Certificate | Sharda Mandir Day School | March 2019 |

### Contact

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/contact-dark.webp">
  <img src="./docs/contact-light.webp" alt="Contact details and form">
</picture>

A form that opens the visitor's email app or WhatsApp with the message filled in, so the site needs no server.

- Email: [vyasvraj92@gmail.com](mailto:vyasvraj92@gmail.com)
- LinkedIn: [vraj-vyas-983249297](https://www.linkedin.com/in/vraj-vyas-983249297)
- GitHub: [VrajVyas11](https://github.com/VrajVyas11)

## Mobile

Every section has its own layout for small screens.

![Home, AI Manga Reader, About me and Experience on a phone](./docs/mobile.webp)

## Features

- **Particle figures.** One WebGL 2 canvas draws every figure from up to 160,000 points and morphs between them. The shapes are generated in a Web Worker, so the page stays responsive.
- **OCR in the browser.** PaddleOCR models run in ONNX Runtime Web inside a worker. They are downloaded only when a visitor starts the demo.
- **Current statistics.** Downloads come from npm, stars and forks from GitHub. Saved figures are shown when a service is unavailable.
- **Light and dark themes.** Light is the default. Screenshots of Chess Theory and AI Manga Reader change with the theme.
- **Search and sharing.** Prerendered HTML, structured data, a sitemap and a preview image for social networks.
- **Visitor numbers.** Vercel Web Analytics and Google Analytics count visits on the live site only. No advertising data is collected, and no cookies are set in the EEA, the United Kingdom and Switzerland.
- **Accessibility.** Keyboard support, descriptions for screen readers and support for the reduced motion setting. The content is readable without JavaScript.

## Tech stack

| Area | Technology |
| --- | --- |
| Interface | React 19, TypeScript |
| Styling | Plain CSS |
| Graphics | WebGL 2, Web Workers |
| Machine learning | ONNX Runtime Web, PaddleOCR models |
| Chess | chess.js |
| Build | Vite 7, static prerendering, ESLint |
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
docs/            Pictures for this README
public/          Screenshots, OCR models, resume and robots.txt
scripts/         Prerendering, sitemap and data scripts
src/
  components/    Header, project gallery, download chart and chess puzzle
  data/          Projects, links and saved statistics
  lib/           OCR worker, GitHub and npm data, visitor numbers
  scene/         WebGL renderer and particle shapes
  sections/      Sections of the page
```

## Updating the content

| Content | File |
| --- | --- |
| Main projects | [`src/data/projects.ts`](./src/data/projects.ts) |
| Smaller projects | [`src/sections/Code.tsx`](./src/sections/Code.tsx) |
| About, experience, skills and education | [`src/sections/About.tsx`](./src/sections/About.tsx) |
| Email and profile links | [`src/data/links.ts`](./src/data/links.ts) |
| Resume | [`public/VrajVyasResume.pdf`](./public/VrajVyasResume.pdf) |
| Title, description and structured data | [`index.html`](./index.html) |

## Deployment

The site is hosted on Vercel. Every push to `main` builds and publishes it. The former address, `vrajvyasportfolio.vercel.app`, forwards here permanently (see [`vercel.json`](./vercel.json)).

## License

Released under the MIT License.
