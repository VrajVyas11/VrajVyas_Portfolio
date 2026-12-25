export interface Letter { char: string; confidence: number }
export interface ReadLine { row: number; box: { x: number; y: number; w: number; h: number }; letters: Letter[] }
export interface ReadResult { width: number; height: number; map: Float32Array; lines: ReadLine[]; findMs: number; readMs: number }
export interface WorkerRequest { image: ImageData }
export type WorkerReply =
  | { type: 'progress'; value: number }
  | { type: 'ready' }
  | { type: 'result'; result: ReadResult }
  | { type: 'error'; message: string };

let worker: Worker | null = null;

/** Reads one picture. The first call also downloads the models. */
export function readImage(image: ImageData, onProgress: (value: number | 'ready') => void): Promise<ReadResult> {
  worker ??= new Worker(new URL('./ocr.worker.ts', import.meta.url), { type: 'module' });
  const active = worker;
  return new Promise((resolve, reject) => {
    active.onmessage = ({ data }: MessageEvent<WorkerReply>) => {
      if (data.type === 'progress') onProgress(data.value);
      else if (data.type === 'ready') onProgress('ready');
      else if (data.type === 'result') resolve(data.result);
      else reject(new Error(data.message));
    };
    active.onerror = (event) => { worker = null; reject(new Error(event.message || 'The reader could not start')); };
    active.postMessage({ image } satisfies WorkerRequest);
  });
}
