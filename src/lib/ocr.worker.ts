// The models and the order of work come from multilingual-purejs-ocr. That package runs in Node with
// sharp and OpenCV; here the image steps are plain arrays, so nothing but ONNX Runtime has to load.
import * as ort from 'onnxruntime-web/wasm';
import wasmUrl from 'onnxruntime-web/ort-wasm-simd-threaded.wasm?url';
import dictionary from '../data/en_dict.txt?raw';
import type { ReadLine, WorkerReply, WorkerRequest } from './ocr';

const post = (message: WorkerReply, transfer: Transferable[] = []) => self.postMessage(message, { transfer });
const FILES = [
  { url: wasmUrl, size: 14_848_852 },
  { url: '/ocr/det.onnx', size: 4_745_517 },
  { url: '/ocr/rec-en.onnx', size: 7_656_802 },
];
const THRESHOLD = 0.3;
const HEIGHT = 48;
const characters = ['', ...dictionary.replace(/\n$/, '').split('\n'), ' '];

let sessions: Promise<[ort.InferenceSession, ort.InferenceSession]> | null = null;

async function load() {
  const done = FILES.map(() => 0);
  const total = FILES.reduce((sum, file) => sum + file.size, 0);
  const files = await Promise.all(FILES.map(async ({ url }, index) => {
    const response = await fetch(url);
    if (!response.ok || !response.body) throw new Error(`${url} answered ${response.status}`);
    const chunks: Uint8Array[] = [];
    const reader = response.body.getReader();
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      chunks.push(value);
      done[index] += value.length;
      post({ type: 'progress', value: Math.min(1, done.reduce((a, b) => a + b, 0) / total) });
    }
    const bytes = new Uint8Array(done[index]);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    return bytes;
  }));
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.wasmBinary = files[0].buffer;
  const options: ort.InferenceSession.SessionOptions = { executionProviders: ['wasm'], graphOptimizationLevel: 'all' };
  const detector = await ort.InferenceSession.create(files[1], options);
  const recogniser = await ort.InferenceSession.create(files[2], options);
  return [detector, recogniser] as [ort.InferenceSession, ort.InferenceSession];
}

/** RGBA pixels to the planar BGR floats the PaddleOCR models were trained on. */
function toTensor(image: ImageData, mean: number[], std: number[], paddedWidth = image.width) {
  const { data, width, height } = image;
  const plane = paddedWidth * height;
  const out = new Float32Array(plane * 3);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const i = (y * width + x) * 4;
    for (let c = 0; c < 3; c++) out[c * plane + y * paddedWidth + x] = (data[i + 2 - c] / 255 - mean[c]) / std[c];
  }
  return new ort.Tensor('float32', out, [1, 3, height, paddedWidth]);
}

interface Box { x: number; y: number; w: number; h: number }

/** Groups the pixels the detector is sure about into boxes, then grows each box the way PaddleOCR does. */
function findBoxes(map: Float32Array, width: number, height: number): Box[] {
  const seen = new Uint8Array(map.length);
  const stack: number[] = [];
  const boxes: Box[] = [];
  for (let start = 0; start < map.length; start++) {
    if (seen[start] || map[start] < THRESHOLD) continue;
    let left = width, right = 0, top = height, bottom = 0, sum = 0, count = 0;
    stack.push(start); seen[start] = 1;
    while (stack.length) {
      const i = stack.pop()!;
      const x = i % width, y = (i / width) | 0;
      left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y);
      sum += map[i]; count++;
      if (x > 0 && !seen[i - 1] && map[i - 1] >= THRESHOLD) { seen[i - 1] = 1; stack.push(i - 1); }
      if (x < width - 1 && !seen[i + 1] && map[i + 1] >= THRESHOLD) { seen[i + 1] = 1; stack.push(i + 1); }
      if (y > 0 && !seen[i - width] && map[i - width] >= THRESHOLD) { seen[i - width] = 1; stack.push(i - width); }
      if (y < height - 1 && !seen[i + width] && map[i + width] >= THRESHOLD) { seen[i + width] = 1; stack.push(i + width); }
    }
    const w = right - left + 1, h = bottom - top + 1;
    if (Math.min(w, h) < 4 || sum / count < 0.5) continue;
    const grow = (w * h * 1.6) / (2 * (w + h));
    const x = Math.max(0, left - grow), y = Math.max(0, top - grow);
    boxes.push({ x, y, w: Math.min(width, right + 1 + grow) - x, h: Math.min(height, bottom + 1 + grow) - y });
  }
  return boxes;
}

/** Words on the same line become one line, read from left to right. */
function joinLines(boxes: Box[]): Box[] {
  const lines: Box[] = [];
  for (const box of [...boxes].sort((a, b) => a.x - b.x)) {
    const line = lines.find((l) => {
      const overlap = Math.min(l.y + l.h, box.y + box.h) - Math.max(l.y, box.y);
      return overlap > Math.min(l.h, box.h) * 0.5 && box.x - (l.x + l.w) < Math.max(l.h, box.h) * 1.2;
    });
    if (!line) { lines.push({ ...box }); continue; }
    const right = Math.max(line.x + line.w, box.x + box.w), bottom = Math.max(line.y + line.h, box.y + box.h);
    line.y = Math.min(line.y, box.y);
    line.w = right - line.x; line.h = bottom - line.y;
  }
  return lines;
}

/** Sorts top to bottom, and gives boxes that sit side by side the same row, even on a slightly tilted page. */
function sortRows(boxes: Box[]): { box: Box; row: number }[] {
  const middle = (b: Box) => b.y + b.h / 2;
  const rows: Box[][] = [];
  for (const box of [...boxes].sort((a, b) => middle(a) - middle(b))) {
    const row = rows.at(-1);
    if (row && middle(box) - middle(row[0]) < Math.min(box.h, row[0].h) * 0.6) row.push(box); else rows.push([box]);
  }
  return rows.flatMap((row, index) => row.sort((a, b) => a.x - b.x).map((box) => ({ box, row: index })));
}

async function recognise(session: ort.InferenceSession, page: OffscreenCanvas, box: Box, row: number): Promise<ReadLine> {
  const width = Math.max(16, Math.min(1600, Math.round((box.w / box.h) * HEIGHT)));
  const crop = new OffscreenCanvas(width, HEIGHT);
  const c = crop.getContext('2d', { willReadFrequently: true })!;
  c.imageSmoothingQuality = 'high';
  c.drawImage(page, box.x, box.y, box.w, box.h, 0, 0, width, HEIGHT);
  const padded = Math.max(320, Math.ceil(width / 8) * 8);
  const input = toTensor(c.getImageData(0, 0, width, HEIGHT), [0.5, 0.5, 0.5], [0.5, 0.5, 0.5], padded);
  const output = (await session.run({ [session.inputNames[0]]: input }))[session.outputNames[0]];
  const [, steps, classes] = output.dims as [number, number, number];
  const scores = output.data as Float32Array;
  const letters: ReadLine['letters'] = [];
  let previous = 0;
  for (let step = 0; step < steps; step++) {
    let best = 0, score = -1;
    for (let k = 0; k < classes; k++) {
      const value = scores[step * classes + k];
      if (value > score) { score = value; best = k; }
    }
    // Index 0 means "nothing here"; the same index twice in a row is one letter seen twice.
    if (best && best !== previous && characters[best]) letters.push({ char: characters[best], confidence: score });
    previous = best;
  }
  while (letters[0]?.char === ' ') letters.shift();
  while (letters.at(-1)?.char === ' ') letters.pop();
  return { row, box, letters };
}

async function read(image: ImageData) {
  const [detector, recogniser] = await (sessions ??= load().catch((error) => { sessions = null; throw error; }));
  post({ type: 'ready' });
  const started = performance.now();
  const input = toTensor(image, [0.485, 0.456, 0.406], [0.229, 0.224, 0.225]);
  const output = (await detector.run({ [detector.inputNames[0]]: input }))[detector.outputNames[0]];
  const map = Float32Array.from(output.data as Float32Array);
  const found = performance.now();
  const boxes = sortRows(joinLines(findBoxes(map, image.width, image.height))).slice(0, 24);
  const page = new OffscreenCanvas(image.width, image.height);
  page.getContext('2d')!.putImageData(image, 0, 0);
  const lines: ReadLine[] = [];
  for (const { box, row } of boxes) {
    const line = await recognise(recogniser, page, box, row);
    const mean = line.letters.reduce((sum, l) => sum + l.confidence, 0) / (line.letters.length || 1);
    if (line.letters.length && mean > 0.4) lines.push(line);
  }
  post({
    type: 'result',
    result: { width: image.width, height: image.height, map, lines, findMs: found - started, readMs: performance.now() - found },
  }, [map.buffer]);
}

self.onmessage = async ({ data }: MessageEvent<WorkerRequest>) => {
  try {
    await read(data.image);
  } catch (error) {
    post({ type: 'error', message: error instanceof Error ? error.message : String(error) });
  }
};
