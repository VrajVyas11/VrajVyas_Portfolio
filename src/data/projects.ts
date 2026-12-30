import type { ShapeName } from '../scene/looks';

export interface View {
  src: string; name: string; text: string; alt: string;
  /** There is a picture for each theme. */
  light?: boolean;
  /** There is a moving picture as well. */
  moving?: boolean;
}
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
    id: 'pdf', name: 'PDF Manipulator', shape: 'stack', repo: 'PDF-Manipulator', short: 'Edits PDFs in the browser',
    lead: 'Edit, sign, merge and convert PDFs in the browser, without uploading them.',
    text: [
      'Click a line in a PDF and retype it. The editor reuses the font inside the file, and it can move pictures, rearrange pages and add a signature.',
      'I rebuilt the whole app in December 2026. All nine tools now run on the visitor’s own device, without an account or a watermark.',
    ],
    facts: [['9', 'tools'], ['0', 'files uploaded'], ['21', 'stars on GitHub']],
    live: 'https://pdfmanipulator.vercel.app', source: 'https://github.com/VrajVyas11/PDF-Manipulator',
    tech: ['Next.js', 'React', 'JavaScript', 'Tailwind CSS', 'WebAssembly', 'PDFium', 'PDF.js', 'pdf-lib'],
    size: [1600, 889],
    views: [
      { src: 'pdf-edit', moving: true, name: 'Edit text', text: 'Click a headline or a price and type a new one. The rest of the page stays as it was.', alt: 'A new headline and a new price being typed into a PDF' },
      { src: 'pdf-sign', name: 'Sign', text: 'Draw a signature, type your name in one of three handwritings or use a picture.', alt: 'A typed signature in three handwritings' },
      { src: 'pdf-annotate', name: 'Annotate', text: 'Highlights, shapes, arrows and comments. Redact takes private text out of the file.', alt: 'A report with highlights, a circle around two bars and an arrow' },
      { src: 'pdf-merge', name: 'Merge', text: 'Drag single pages or whole files into order. A coloured dot shows where each page came from.', alt: 'The pages of two files, ready to become one PDF' },
      { src: 'pdf-split', name: 'Split', text: 'Click the pages or type them, and save one file, one per range or one per page.', alt: 'A PDF split into two page ranges' },
      { src: 'pdf-compress', name: 'Compress', text: 'Several files at once, with the size before and after. The result is never larger than the original.', alt: 'Two PDFs with their size before and after' },
      { src: 'pdf-add', name: 'Add pages', text: 'Write a page with headings, lists and pictures, or insert blank pages and other PDFs.', alt: 'A new page being written in the editor' },
      { src: 'pdf-extract', name: 'Extract images', text: 'Saves photos at their original size, and finds charts that are made of lines.', alt: 'Four pictures found in a PDF' },
      { src: 'pdf-word', name: 'Word to PDF', text: 'Keeps tables, footnotes and page numbers, and the words can still be selected.', alt: 'A Word document converted to a PDF' },
    ],
    phones: { size: [585, 1200], views: [
      { src: 'pdf-m-home', name: 'Home', text: 'Every tool, one tap away.', alt: 'The home page on a phone' },
      { src: 'pdf-m-edit', name: 'Editor', text: 'Tap anything to change it.', alt: 'A report open in the editor on a phone' },
      { src: 'pdf-m-annotate', name: 'Annotator', text: 'Mark up with a finger.', alt: 'The annotator on a phone' },
      { src: 'pdf-m-merge', name: 'Merge', text: 'Hold a page to drag it.', alt: 'Pages of two files on a phone' },
      { src: 'pdf-m-compress', name: 'Compress', text: 'Three levels, one fine setting.', alt: 'The quality settings on a phone' },
    ] },
    notes: [
      ['My own editing engine', 'About 4,900 lines of code read a page, change its text and write it back. What you delete is left out of the saved file, not only hidden.'],
      ['Word without Word', 'I wrote the converter as well. It lays out tables, columns, headers and footnotes in the browser, and the text stays real text.'],
      ['No server any more', 'The old version sent files to a server for editing and conversion. Now PDFium runs as WebAssembly in a worker, so they stay on the device.'],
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
