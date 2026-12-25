import type { ShapeName } from '../scene/looks';

export interface View { src: string; name: string; text: string; alt: string; light?: boolean }
export interface Project {
  id: string; name: string; shape: ShapeName; repo: string;
  /** One line for the list in the first screen and the menu. */
  short: string;
  lead: string; text: string[];
  facts: [string, string][];
  live?: string; source: string; hosting?: string;
  tech: string[];
  /** None for a package, which has nothing to photograph. */
  size: [number, number]; views: View[];
  /** Pictures from a phone, for apps that also work on one. */
  phones?: { size: [number, number]; views: View[] };
  notes: [string, string][];
}

export const PROJECTS: Project[] = [
  {
    id: 'chess', name: 'Chess Theory', shape: 'king', repo: 'ChessTheory', short: 'Openings and game review',
    lead: 'A free app that teaches chess openings, makes you remember them and reviews your own games.',
    text: [
      'It shows each move with the reason behind it, then asks you to play the line from memory. Moves you miss come back soon, and moves you know come back less often.',
      'Enter a Chess.com or Lichess username and it rates every move you played, from brilliant to blunder, and explains it in plain words.',
    ],
    facts: [['74', 'openings'], ['19,000+', 'lines in four levels'], ['4,000+', 'puzzles from real games']],
    live: 'https://chesstheory.vercel.app', source: 'https://github.com/VrajVyas11/ChessTheory',
    tech: ['React', 'TypeScript', 'Vite', 'Zustand', 'WebAssembly', 'Vitest'],
    size: [1600, 1000],
    views: [
      { src: 'chess-review', light: true, name: 'Game review', text: 'Every move gets a rating and an explanation. Here it marks a move from Byrne against Fischer, 1956, as brilliant.', alt: 'Game review in Chess Theory with the board, the coach and the engine lines' },
      { src: 'chess-lesson', light: true, name: 'Lessons', text: 'An arrow shows the move and a coach explains it. Then you play the whole line without help.', alt: 'A lesson with a large board and an arrow for the next move' },
      { src: 'chess-explore', light: true, name: 'Explorer', text: 'Stockfish’s best lines next to the moves that club players, strong players and masters choose.', alt: 'The explorer in the Italian Game with engine lines and popular replies' },
      { src: 'chess-tree', light: true, name: 'Repertoire tree', text: 'The whole opening as a tree, with how often each reply is played and what you have learned.', alt: 'An opening drawn as a tree of moves' },
      { src: 'chess-puzzle', light: true, name: 'Puzzles', text: 'Rated puzzles near your level, a timed rush and a new one for everybody each day.', alt: 'A rated puzzle with the board and the coach' },
      { src: 'chess-coach', light: true, name: 'Coaches', text: 'Eight coaches with their own character and voice, four of them taken from mythology.', alt: 'The eight coaches to choose from in the settings' },
      { src: 'chess-today', light: true, name: 'Daily plan', text: 'Reviews first, then a new line, the moves you missed and a practice game.', alt: 'The plan for today with four steps and the next line on the board' },
    ],
    phones: { size: [585, 1266], views: [
      { src: 'chess-m-today', light: true, name: 'Today', text: 'The plan for the day.', alt: 'Today’s session on a phone' },
      { src: 'chess-m-openings', light: true, name: 'Openings', text: '35 for White, 39 for Black.', alt: 'The list of openings on a phone' },
      { src: 'chess-m-lesson', light: true, name: 'Lesson', text: 'Board and coach in one view.', alt: 'A lesson on a phone' },
      { src: 'chess-m-explore', light: true, name: 'Explorer', text: 'Notes, engine and database.', alt: 'The explorer on a phone' },
      { src: 'chess-m-puzzles', light: true, name: 'Puzzles', text: 'Rated, rush and daily.', alt: 'A puzzle on a phone' },
    ] },
    notes: [
      ['Stockfish 19 in the browser', 'The engine is compiled to WebAssembly and runs on the visitor’s device, so analysis needs no server.'],
      ['No account needed', 'Repertoires, reviews and games are stored in IndexedDB. The app installs on a phone and opens without a connection.'],
      ['Spaced repetition', 'The FSRS algorithm decides for every single move when it should come back.'],
    ],
  },
  {
    id: 'manga', name: 'AI Manga Reader', shape: 'book', repo: 'AI_Manga_Reader', short: 'Translates and reads aloud',
    lead: 'Read new manga chapters in your own language on the day they come out.',
    text: [
      'New chapters appear in Japanese, Korean or Chinese, and an official translation can take months. The app finds the text on a page, translates it and places it over the original artwork.',
      'It can also read a page aloud, and it keeps your history, bookmarks and favourites in a library.',
    ],
    facts: [['60', 'stars on GitHub'], ['38', 'forks'], ['5,300', 'users in its first three weeks of analytics']],
    live: 'https://ai-mangareader.vercel.app/', source: 'https://github.com/AI-Manga-Readers/AI_Manga_Reader', hosting: 'I paused development in October 2025 because of copyright concerns about MangaDex, where the chapters come from. The app and its code are still online.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'ONNX Runtime'],
    size: [1600, 728],
    views: [
      { src: 'manga-translate', light: true, name: 'Translation', text: 'An Indonesian page with the English text placed over the original, and the full text beside it.', alt: 'A manga page with English translations over the speech bubbles' },
      { src: 'manga-listen', light: true, name: 'Read aloud', text: 'More than 20 voices with adjustable speed. The reader moves on to the next page by itself.', alt: 'The voice settings beside a manga page' },
      { src: 'manga-discover', light: true, name: 'Discover', text: 'New releases, rankings and what readers are discussing, from the MangaDex API.', alt: 'The home page with a featured series, community activity and the open menu' },
      { src: 'manga-settings', light: true, name: 'Reader', text: 'Vertical or horizontal, one page or two, and a sidebar for chapters and languages.', alt: 'The reader with its settings open beside a translated page' },
      { src: 'manga-library', light: true, name: 'Library', text: 'Reading history, favourite chapters and bookmarked series in one place.', alt: 'The library with the reading history' },
    ],
    phones: { size: [694, 1080], views: [
      { src: 'manga-m-home', light: true, name: 'Home', text: 'Featured series and history.', alt: 'The home page on a phone' },
      { src: 'manga-m-details', light: true, name: 'Series', text: 'Rating, status and chapters.', alt: 'The page of a series on a phone' },
      { src: 'manga-m-actions', light: true, name: 'Two buttons', text: 'Translate, or read aloud.', alt: 'A page with the buttons Translate and Read Aloud' },
      { src: 'manga-m-translated', light: true, name: 'Translated', text: 'English on the original page.', alt: 'A translated page on a phone' },
      { src: 'manga-m-library', light: true, name: 'Library', text: 'Continue where you stopped.', alt: 'The library on a phone' },
    ] },
    notes: [
      ['Reading order', 'Speech bubbles run right to left and split one sentence into fragments. A grouping step puts them in order and joins them before translation.'],
      ['Placed on the page', 'Every line keeps its position from recognition to translation, so the result lands on the right bubble.'],
      ['OCR without Python', 'Recognition uses PaddleOCR models on ONNX Runtime. The same approach is on npm as my package, which has its own chapter below.'],
    ],
  },
  {
    id: 'ocr', name: 'multilingual-purejs-ocr', shape: 'scan', repo: 'Multilingual_PureJS_Based_OCR', short: 'Text recognition for Node.js',
    lead: 'An npm package that reads the text in an image, without Python.',
    text: [
      'PaddleOCR is normally used from Python. My package runs its models in Node.js, so a JavaScript project can read an image after one install. The models and dictionaries are included.',
      'It finds every line, reads it and groups the lines into paragraphs, with a position and a confidence for each.',
    ],
    facts: [['', 'downloads from npm'], ['', 'in the busiest week'], ['12', 'stars on GitHub']],
    live: 'https://www.npmjs.com/package/multilingual-purejs-ocr', source: 'https://github.com/VrajVyas11/Multilingual_PureJS_Based_OCR',
    tech: ['Node.js', 'JavaScript', 'ONNX Runtime', 'OpenCV', 'npm'],
    size: [0, 0], views: [],
    notes: [
      ['Five language models', 'English, Chinese, Japanese and Korean, and one model for languages in the Latin script such as Spanish, French and Portuguese.'],
      ['Lines become paragraphs', 'A grouping step joins lines that belong together. Its distances can be changed for comics, forms or receipts.'],
      ['Open to change', 'Thresholds, box sizes and threads are options, and custom ONNX models can replace the included ones.'],
    ],
  },
  {
    id: 'pdf', name: 'PDF Manipulator', shape: 'stack', repo: 'PDF-Manipulator', short: 'Nine PDF tools in one app',
    lead: 'Nine PDF tools in one web app, from merging files to a full annotator.',
    text: [
      'Edit, annotate, merge, split, compress and convert documents without installing anything.',
      'I have worked on it since October 2024. The annotator alone has highlights, ink, shapes, stamps, redaction, search and page thumbnails.',
    ],
    facts: [['9', 'tools'], ['21', 'stars on GitHub'], ['190+', 'commits']],
    live: 'https://pdf-manipulator-gdqt.onrender.com/', source: 'https://github.com/VrajVyas11/PDF-Manipulator', hosting: 'The free server sleeps when nobody uses it, so the first visit can take a minute.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Puppeteer', 'Docker'],
    size: [1530, 827],
    views: [
      { src: 'pdf-annotate', name: 'Annotate', text: 'Highlights, ink, shapes, stamps and redaction, with thumbnails and search.', alt: 'The annotator with a newsletter open and handwriting on the page' },
      { src: 'pdf-edit', name: 'Edit', text: 'Change the text of an existing PDF in a full editor.', alt: 'A paper with an edited title in the PDF editor' },
      { src: 'pdf-merge', name: 'Merge', text: 'Combine several files and arrange the pages before saving.', alt: 'Pages of two files side by side, ready to merge' },
      { src: 'pdf-split', name: 'Split', text: 'Enter page numbers and get those pages as a new file.', alt: 'Page numbers entered above the page previews' },
      { src: 'pdf-compress', name: 'Compress', text: 'Choose a quality and compare the sizes before downloading.', alt: 'A quality slider with the original and compressed size' },
      { src: 'pdf-extract', name: 'Extract images', text: 'Save every image inside a PDF as a separate file.', alt: 'Three images taken out of a PDF' },
      { src: 'pdf-images', name: 'Images to PDF', text: 'Turn photos and scans into one document.', alt: 'An image converted to a PDF' },
      { src: 'pdf-add', name: 'Add pages', text: 'Write a new page in an editor and insert it anywhere.', alt: 'The page editor with formatting tools' },
      { src: 'pdf-word', name: 'Word to PDF', text: 'Convert .doc and .docx files.', alt: 'A Word file converted to PDF' },
    ],
    notes: [
      ['27 modules from one file', 'The annotator had grown into a component of 2,845 lines. I split it into 27 smaller modules that can be changed one at a time.'],
      ['Browser and server', 'Merging and splitting use pdf-lib and PDF.js. Word conversion, editing and image extraction run on the server.'],
      ['Runs anywhere', 'Everything the converters need is packed in a Docker image, so every deployment behaves the same.'],
    ],
  },
  {
    id: 'windows', name: 'Windows 11 in React', shape: 'window', repo: 'React_Windows_11', short: 'A working desktop in the browser',
    lead: 'The Windows 11 desktop rebuilt in React, with windows you can drag, stack and close.',
    text: [
      'It starts at the lock screen and opens to a desktop with a Start menu, search, a right-click menu and a taskbar. Restart and shut down work too.',
      'Dragging is written from scratch without a library. Framer Motion handles only the animation.',
    ],
    facts: [['8', 'apps on the desktop'], ['9', 'stars on GitHub'], ['6', 'forks']],
    live: 'https://react-windows-11.vercel.app/', source: 'https://github.com/VrajVyas11/React_Windows_11',
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    size: [1600, 727],
    views: [
      { src: 'win-start', name: 'Start menu', text: 'Pinned apps, search, recent files and the power menu.', alt: 'The Start menu open on the desktop' },
      { src: 'win-vscode', name: 'VS Code', text: 'The editor in a window you can move around the desktop.', alt: 'VS Code in a window on the desktop' },
      { src: 'win-terminal', name: 'Terminal', text: 'Accepts basic commands.', alt: 'The terminal on the desktop' },
      { src: 'win-browser', name: 'Browser', text: 'Tabs, an address bar and search results.', alt: 'A browser window with search results' },
      { src: 'win-drawboard', name: 'DrawBoard', text: 'A whiteboard with pens, shapes and colours.', alt: 'The drawing board with handwriting' },
      { src: 'win-calculator', name: 'Calculator', text: 'Basic arithmetic in the layout of the original.', alt: 'The calculator on the desktop' },
    ],
    notes: [],
  },
  {
    id: 'calories', name: 'AI Calories Tracker', shape: 'phone', repo: 'AI_Calories_Tracker', short: 'Calories from a meal photo',
    lead: 'A mobile app that turns a photo of your meal into calories, protein, carbs and fat.',
    text: [
      'It recognises the food in the picture, looks up each item in the USDA database and estimates how much of it is on the plate. You adjust the portions and add the meal to your day.',
    ],
    facts: [['17', 'stars on GitHub'], ['4', 'forks'], ['USDA', 'nutrition database']],
    source: 'https://github.com/VrajVyas11/AI_Calories_Tracker',
    tech: ['Flutter', 'Dart', 'Supabase', 'Android'],
    size: [520, 1099],
    views: [
      { src: 'calories-4', name: 'Set your goals', text: 'Daily calories, protein, carbs and fat.', alt: 'The goals screen' },
      { src: 'calories-7', name: 'Scan a meal', text: 'Every food is listed with its calories.', alt: 'A scanned lasagne with the detected foods' },
      { src: 'calories-8', name: 'Adjust it', text: 'Change the serving or a single ingredient.', alt: 'The portion sliders before adding a meal' },
      { src: 'calories-9', name: 'Follow the day', text: 'What you have eaten against your goals.', alt: 'The dashboard with today’s meals' },
      { src: 'calories-10', name: 'See the trend', text: 'Averages and how often you hit the target.', alt: 'A chart of calories per day' },
    ],
    notes: [],
  },
];
