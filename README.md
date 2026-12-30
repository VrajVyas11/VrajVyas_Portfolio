<div align="center">

<img src="./public/favicon.svg" alt="" width="84" height="84">

# Vraj Vyas

**Full stack software developer from Nadiad, Gujarat, and Junior Software Engineer at WiseDV India.**<br>
This is the code of my portfolio: my projects, drawn in sand.

[![Open the portfolio](https://img.shields.io/badge/Open_the_portfolio-vrajvyas.vercel.app-b97a08?style=for-the-badge&logo=vercel&logoColor=white)](https://vrajvyas.vercel.app)
<br>
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Vraj_Vyas-3b424f?style=for-the-badge)](https://www.linkedin.com/in/vraj-vyas-983249297)
[![npm downloads](https://img.shields.io/npm/dm/multilingual-purejs-ocr?style=for-the-badge&logo=npm&logoColor=white&label=downloads&labelColor=3b424f&color=a83a26)](https://www.npmjs.com/package/multilingual-purejs-ocr)
[![Resume](https://img.shields.io/badge/Resume-PDF-3b424f?style=for-the-badge)](https://vrajvyas.vercel.app/VrajVyasResume.pdf)

</div>

<a href="https://vrajvyas.vercel.app">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/home-dark.webp">
  <img src="./docs/home-light.webp" alt="The first screen of the portfolio. Grains of sand form a stack of pages, a manga, chess pieces, a scanned page and a phone, one after another">
</picture>
</a>

# Contents

- [The projects](#the-projects)
  - [PDF Manipulator](#pdf-manipulator) · [AI Manga Reader](#ai-manga-reader) · [Chess Theory](#chess-theory)
  - [multilingual-purejs-ocr](#multilingual-purejs-ocr) · [AI Calories Tracker](#ai-calories-tracker) · [Windows 11 in React](#windows-11-in-react)
- [The rest of the page](#the-rest-of-the-page)
  - [GitHub stars](#github-stars) · [More on GitHub](#more-on-github) · [About me](#about-me)
  - [Experience](#experience) · [Skills](#skills) · [Education](#education) · [Contact](#contact)
- [On a phone](#on-a-phone)
- [How it is built](#how-it-is-built)
- [Run it yourself](#run-it-yourself)
- [License](#license)

# The projects

| Project | What it does | Open |
| --- | --- | --- |
| [**PDF Manipulator**](#pdf-manipulator) | Edits, signs, merges and converts PDFs in the browser | [App](https://pdfmanipulator.vercel.app) · [Code](https://github.com/VrajVyas11/PDF-Manipulator) |
| [**AI Manga Reader**](#ai-manga-reader) | Translates manga pages and reads them aloud | [App](https://ai-mangareader.vercel.app/) · [Code](https://github.com/AI-Manga-Readers/AI_Manga_Reader) |
| [**Chess Theory**](#chess-theory) | Teaches chess openings and reviews your own games | [App](https://chesstheory.vercel.app) · [Code](https://github.com/VrajVyas11/ChessTheory) |
| [**multilingual-purejs-ocr**](#multilingual-purejs-ocr) | Reads the text in an image with Node.js, without Python | [npm](https://www.npmjs.com/package/multilingual-purejs-ocr) · [Code](https://github.com/VrajVyas11/Multilingual_PureJS_Based_OCR) |
| [**AI Calories Tracker**](#ai-calories-tracker) | Turns a photo of a meal into calories and nutrients | [Code](https://github.com/VrajVyas11/AI_Calories_Tracker) |
| [**Windows 11 in React**](#windows-11-in-react) | A working Windows desktop in the browser | [App](https://react-windows-11.vercel.app/) · [Code](https://github.com/VrajVyas11/React_Windows_11) |

<br>

<h2 id="pdf-manipulator"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/titles/pdf-dark.webp"><img src="./docs/titles/pdf-light.webp" alt="PDF Manipulator" width="100%"></picture></h2>

Edit, sign, merge and convert PDFs in the browser, without uploading them. I rebuilt the whole app in December 2026, and all nine tools now run on the visitor's own device.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/pdf-dark.webp">
  <img src="./docs/pdf-light.webp" alt="PDF Manipulator with a headline being changed, and small pictures of the other tools">
</picture>

- **Edit text:** click a line and retype it. The editor reuses the font inside the file, with an engine of about 4,900 lines written for it.
- **Sign:** draw a signature, type your name or use a picture.
- **Redact:** takes private text out of the file instead of covering it.
- **Word to PDF:** keeps tables, footnotes and page numbers, and the text stays selectable.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/pdf-phones-dark.webp">
  <img src="./docs/pdf-phones-light.webp" alt="Home, editor, annotator, merge and compress on a phone">
</picture>

**Made with** Next.js, React, Tailwind CSS, PDFium as WebAssembly, PDF.js and pdf-lib.

<br>

<h2 id="ai-manga-reader"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/titles/manga-dark.webp"><img src="./docs/titles/manga-light.webp" alt="AI Manga Reader" width="100%"></picture></h2>

Read new manga chapters in your own language on the day they come out. The app finds the text on a page, translates it and places it over the original artwork.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/manga-dark.webp">
  <img src="./docs/manga-light.webp" alt="A translated manga page in AI Manga Reader">
</picture>

- **Translation:** puts speech bubbles in reading order and joins split sentences first, so every line lands on the right bubble.
- **Read aloud:** speaks the text of a page.
- **Library:** keeps your history, bookmarks and favourites.
- **5,300 users** in its first three weeks of analytics.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/manga-phones-dark.webp">
  <img src="./docs/manga-phones-light.webp" alt="Five screens of AI Manga Reader on a phone">
</picture>

I paused development in October 2025 because of copyright concerns about MangaDex, where the chapters come from. The app and its code are still online.

**Made with** Next.js, React, TypeScript, Tailwind CSS, TanStack Query and ONNX Runtime.

<br>

<h2 id="chess-theory"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/titles/chess-dark.webp"><img src="./docs/titles/chess-light.webp" alt="Chess Theory" width="100%"></picture></h2>

A free app that teaches chess openings, makes you remember them and reviews your own games.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/chess-dark.webp">
  <img src="./docs/chess-light.webp" alt="A game review in Chess Theory with a brilliant move">
</picture>

- **Openings:** 74 of them, with more than 19,000 lines in four levels. An algorithm decides when each move should come back.
- **Game review:** enter a Chess.com or Lichess name, and every move gets a rating and an explanation in plain words.
- **Puzzles:** more than 4,000, taken from real games.
- **No server for analysis:** Stockfish 19 runs in the browser as WebAssembly. The app needs no account and opens without a connection.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/chess-phones-dark.webp">
  <img src="./docs/chess-phones-light.webp" alt="Five screens of Chess Theory on a phone">
</picture>

The section on the site ends with a position you can play: Donald Byrne against Bobby Fischer, New York 1956.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/chess-puzzle-dark.webp">
  <img src="./docs/chess-puzzle-light.webp" alt="A chess board with the question: find the best move">
</picture>

**Made with** React, TypeScript, Vite, Zustand, WebAssembly and Vitest.

<br>

<h2 id="multilingual-purejs-ocr"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/titles/ocr-dark.webp"><img src="./docs/titles/ocr-light.webp" alt="multilingual-purejs-ocr" width="100%"></picture></h2>

An npm package that reads the text in an image. PaddleOCR is normally used from Python. This package runs its models in Node.js, so a JavaScript project can read an image after one install.

```bash
npm install multilingual-purejs-ocr
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/ocr-dark.webp">
  <img src="./docs/ocr-light.webp" alt="Downloads per week since October 2025, beside three lines of code">
</picture>

- **Five language models:** English, Chinese, Japanese, Korean, and one for languages in the Latin script.
- **Paragraphs:** lines that belong together are joined, with a position and a confidence for each.
- **Open to change:** use your own ONNX models, thresholds and thread settings.

The site has a demo that runs in the browser. Take the sample picture, write a word or choose a photo. The picture never leaves your device.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/ocr-demo-dark.webp">
  <img src="./docs/ocr-demo-light.webp" alt="The OCR demo with a boarding pass and the text it recognised">
</picture>

**Made with** Node.js, JavaScript, ONNX Runtime and OpenCV.

<br>

<h2 id="ai-calories-tracker"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/titles/calories-dark.webp"><img src="./docs/titles/calories-light.webp" alt="AI Calories Tracker" width="100%"></picture></h2>

A mobile app that turns a photo of your meal into calories, protein, carbohydrates and fat. It recognises the food, looks up each item in the USDA database and estimates how much is on the plate. You can adjust the portions before you save the meal.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/calories-dark.webp">
  <img src="./docs/calories-light.webp" alt="Goals, scan, portion, day and trend in AI Calories Tracker">
</picture>

**Made with** Flutter, Dart and Supabase, for Android.

<br>

<h2 id="windows-11-in-react"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/titles/windows-dark.webp"><img src="./docs/titles/windows-light.webp" alt="Windows 11 in React" width="100%"></picture></h2>

The Windows 11 desktop rebuilt in React, with windows you can drag, stack and close.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/windows-dark.webp">
  <img src="./docs/windows-light.webp" alt="Windows 11 in React with the Start menu open">
</picture>

- **The desktop:** lock screen, Start menu, search, taskbar and a right-click menu. Restart and shut down work too.
- **Eight apps**, among them VS Code, a terminal, a browser and a drawing board.
- **Dragging** is written from scratch, without a library.

**Made with** React, JavaScript, Tailwind CSS, Framer Motion and Vite.

<br>

# The rest of the page

<h2 id="github-stars"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/titles/stars-dark.webp"><img src="./docs/titles/stars-light.webp" alt="GitHub stars" width="100%"></picture></h2>

One star for every star my repositories have received. Point at a project and its share lights up. Below are the npm downloads and the visitors of AI Manga Reader.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/stars-dark.webp">
  <img src="./docs/stars-light.webp" alt="A wall of 154 stars, 39,939 npm downloads and 5,300 users of AI Manga Reader">
</picture>

<br>

<h2 id="more-on-github"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/titles/more-dark.webp"><img src="./docs/titles/more-light.webp" alt="More on GitHub" width="100%"></picture></h2>

Six smaller projects with pictures, and a button that lists all the others.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/more-dark.webp">
  <img src="./docs/more-light.webp" alt="easyocr-js, Imaginify, AI voice chat, Vaadin Chat, Anime Explorer and Drawboard">
</picture>

<br>

<h2 id="about-me"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/titles/about-dark.webp"><img src="./docs/titles/about-light.webp" alt="About me" width="100%"></picture></h2>

I take an idea all the way to an app that people open and use. By day I work on broadcast software at WiseDV India. My own projects are mostly React, Next.js and Node.js, and when one needs something else, I learn it: Flutter for the calories tracker, WebAssembly for the chess engine, machine learning models for reading manga.

I live in Nadiad, Gujarat, and speak English, Hindi and Gujarati. The portrait on the site is made of sand too.

<br>

<h2 id="experience"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/titles/experience-dark.webp"><img src="./docs/titles/experience-light.webp" alt="Experience" width="100%"></picture></h2>

| When | Position | Company |
| --- | --- | --- |
| Since 20 April 2026 | **Junior Software Engineer** | WiseDV India |
| 7 December 2025 to 20 April 2026 | **Intern** | WiseDV India |
| December 2023 to April 2024 | **Software development intern** | CodeEwing Pvt. Ltd., Vadodara |

WiseDV India makes software for TV channels and streaming platforms: playout, ad insertion, stream monitoring and OTT.

<br>

<h2 id="skills"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/titles/skills-dark.webp"><img src="./docs/titles/skills-light.webp" alt="Skills" width="100%"></picture></h2>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/skills-dark.webp">
  <img src="./docs/skills-light.webp" alt="Skills in six groups: front end, back end, databases, languages, mobile and tools">
</picture>

<br>

<h2 id="education"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/titles/education-dark.webp"><img src="./docs/titles/education-light.webp" alt="Education" width="100%"></picture></h2>

| When | Degree | School |
| --- | --- | --- |
| 2024 to April 2026 | **Master of Computer Applications** | Maharaja Sayajirao University, Vadodara |
| April 2024 | **Bachelor of Computer Applications** | Dharmsinh Desai University, Nadiad |
| May 2021 | **Higher Secondary Certificate** | Sharda Mandir Day School |
| March 2019 | **Secondary School Certificate** | Sharda Mandir Day School |

<br>

<h2 id="contact"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/titles/contact-dark.webp"><img src="./docs/titles/contact-light.webp" alt="Contact" width="100%"></picture></h2>

The form on the site opens your email app or WhatsApp with the message filled in, so the site needs no server.

- **Email:** [vyasvraj92@gmail.com](mailto:vyasvraj92@gmail.com)
- **LinkedIn:** [vraj-vyas-983249297](https://www.linkedin.com/in/vraj-vyas-983249297)
- **GitHub:** [VrajVyas11](https://github.com/VrajVyas11)

# On a phone

Every section has its own layout for small screens.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/mobile-dark.webp">
  <img src="./docs/mobile-light.webp" alt="Home, PDF Manipulator, About me and Experience on a phone">
</picture>

# How it is built

| Part | Made with |
| --- | --- |
| Page | [React 19](https://react.dev), TypeScript and plain CSS, without a UI library |
| Sand | One WebGL 2 canvas for the whole page, written without a 3D library |
| OCR demo | [ONNX Runtime Web](https://onnxruntime.ai) with PaddleOCR models, in a web worker |
| Chess position | [chess.js](https://github.com/jhlywa/chess.js) |
| Build | [Vite 7](https://vite.dev), then every section is written into static HTML |
| Hosting | [Vercel](https://vercel.com) |

- **The sand:** up to 160,000 grains form each figure and travel to the next one. The figures are made in a web worker, so the page stays responsive. You can take a figure and turn it.
- **Two themes:** light by default, dark with one click. The pictures of Chess Theory and AI Manga Reader change with it.
- **Current numbers:** downloads come from npm, stars and forks from GitHub. Saved numbers are shown when one of them does not answer.
- **For everyone:** it works with a keyboard and a screen reader, respects the reduced motion setting, and can be read without JavaScript.
- **Search engines** get finished HTML, structured data, a sitemap and a picture for sharing.
- **Visits** are counted with Vercel and Google Analytics, on the live site only and without advertising. No cookies are set in the EEA, the United Kingdom and Switzerland.

```text
docs/            pictures for this README
public/          screenshots, OCR models, resume and robots.txt
scripts/         writing the static HTML, sitemap and data
src/
  components/    header, project gallery, download chart and chess position
  data/          projects, links and saved numbers
  lib/           OCR worker, GitHub and npm data, visit counters
  scene/         the sand: renderer and figures
  sections/      the sections of the page
```

# Run it yourself

You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
git clone https://github.com/VrajVyas11/VrajVyas_Portfolio.git
cd VrajVyas_Portfolio
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

| Command | What it does |
| --- | --- |
| `npm run build` | Checks the types, builds the site and writes the HTML into `dist` |
| `npm run preview` | Shows the finished build |
| `npm run lint` | Runs ESLint |
| `npm run repos` | Refreshes the saved numbers from GitHub |

## Change the content

| Content | File |
| --- | --- |
| Main projects and their order | [`src/data/projects.ts`](./src/data/projects.ts) |
| Smaller projects | [`src/sections/Code.tsx`](./src/sections/Code.tsx) |
| About, experience, skills and education | [`src/sections/About.tsx`](./src/sections/About.tsx) |
| The page at `/about` | [`src/pages/AboutPage.tsx`](./src/pages/AboutPage.tsx) |
| Email and profile links | [`src/data/links.ts`](./src/data/links.ts) |
| Resume | [`public/VrajVyasResume.pdf`](./public/VrajVyasResume.pdf) |
| Title and description for search engines | [`index.html`](./index.html) |

Vercel builds and publishes every push to `main`. The former address, `vrajvyasportfolio.vercel.app`, forwards to the new one (see [`vercel.json`](./vercel.json)).

# License

Released under the [MIT License](LICENSE).
