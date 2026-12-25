// Runs in a worker. Every object on the page is a cloud of points with a position, a surface direction and a brightness.
// Flat things (paper, books) take their points from a drawing; the chess king is turned on a lathe.
import type { ShapeName } from './looks';
import SNIPPET from './snippet.txt?raw';


interface Cloud { position: Float32Array; normal: Float32Array; light: Float32Array }
type Vec = [number, number, number];

// A fixed seed, so the objects look the same on every visit.
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class Builder {
  position: number[] = []; normal: number[] = []; light: number[] = [];
  add(p: Vec, n: Vec, light: number) { this.position.push(...p); this.normal.push(...n); this.light.push(light); }
  done(count: number): Cloud {
    const size = this.light.length;
    const out = { position: new Float32Array(count * 3), normal: new Float32Array(count * 3), light: new Float32Array(count) };
    for (let i = 0; i < count; i++) {
      const j = i % size;
      for (let k = 0; k < 3; k++) { out.position[i * 3 + k] = this.position[j * 3 + k]; out.normal[i * 3 + k] = this.normal[j * 3 + k]; }
      out.light[i] = this.light[j];
    }
    return out;
  }
}

type Draw = (c: OffscreenCanvasRenderingContext2D, width: number, height: number) => void;

/** Draws a page and returns a function that picks places where there is ink, together with how strong the ink is. */
function ink(width: number, height: number, draw: Draw, next: () => number) {
  const canvas = new OffscreenCanvas(width, height);
  const c = canvas.getContext('2d', { willReadFrequently: true })!;
  c.fillStyle = c.strokeStyle = '#fff';
  draw(c, width, height);
  const { data } = c.getImageData(0, 0, width, height);
  const places: number[] = [];
  for (let i = 0; i < width * height; i++) if (data[i * 4 + 3] > 40 && data[i * 4] > 30) places.push(i);
  return () => {
    const i = places[(next() * places.length) | 0];
    return { u: ((i % width) + next()) / width, v: (((i / width) | 0) + next()) / height, strength: data[i * 4] / 255 };
  };
}

type Surface = (u: number, v: number) => Vec;
/** Direction of a surface at a point, from two short steps along it. */
function facing(surface: Surface, u: number, v: number): Vec {
  const e = 0.004, a = surface(u, v), b = surface(u + e, v), c = surface(u, v + e);
  const x: Vec = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], y: Vec = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const n: Vec = [y[1] * x[2] - y[2] * x[1], y[2] * x[0] - y[0] * x[2], y[0] * x[1] - y[1] * x[0]];
  const length = Math.hypot(...n) || 1;
  return [n[0] / length, n[1] / length, n[2] / length];
}

function printed(out: Builder, surface: Surface, pick: ReturnType<typeof ink>, count: number, next: () => number, body = 0.3, bodyLight = 0.2) {
  for (let i = 0; i < count; i++) {
    if (next() < body) {
      const u = next(), v = next();
      out.add(surface(u, v), facing(surface, u, v), bodyLight);
    } else {
      const { u, v, strength } = pick();
      out.add(surface(u, v), facing(surface, u, v), 0.35 + 0.65 * strength);
    }
  }
}

/** An open laptop. The editor on its screen shows the reading steps of the OCR package, shortened. */
function code(count: number): Cloud {
  const next = random(7), out = new Builder();
  const W = 4.7, H = 3.0, D = 2.75, FLOOR = -1.1, BACK = -0.75, LEAN = 0.2, THICK = 0.15;
  const screen = ink(1500, 957, (c, w, h) => {
    c.lineWidth = 16; c.beginPath(); c.roundRect(10, 10, w - 20, h - 20, 44); c.stroke();
    c.fillStyle = '#8a8a8a'; c.beginPath(); c.arc(w / 2, 36, 6, 0, 7); c.fill();
    // Tab bar and file list.
    c.fillStyle = '#5c5c5c'; c.fillRect(44, 118, w - 88, 5); c.fillRect(286, 118, 5, h - 162);
    ['#fff', '#aaa', '#666'].forEach((tone, i) => { c.fillStyle = tone; c.beginPath(); c.arc(78 + i * 42, 82, 13, 0, 7); c.fill(); });
    c.font = '600 36px ui-monospace, Consolas, monospace'; c.fillStyle = '#eee'; c.fillText('read.js', 322, 95);
    [0.62, 0.8, 0.5, 0.72, 0.9, 0.56, 0.7].forEach((length, i) => { c.fillStyle = i === 2 ? '#fff' : '#6d6d6d'; c.beginPath(); c.roundRect(i > 0 && i < 5 ? 92 : 68, 168 + i * 62, length * 176, 15, 7); c.fill(); });
    c.font = '700 47px ui-monospace, Consolas, monospace';
    SNIPPET.trimEnd().split('\n').forEach((line, i) => {
      let x = 330;
      // Words of the language stand back a little, names stand out.
      for (const part of line.split(/(\b(?:const|await|for|of|return)\b|[(){};=.,]+)/)) { c.fillStyle = /^(const|await|for|of|return)$/.test(part) ? '#8d8d8d' : /^[(){};=.,]+$/.test(part) ? '#777' : '#fff'; c.fillText(part, x, 196 + i * 76); x += c.measureText(part).width; }
    });
    c.fillStyle = '#ddd'; c.fillRect(330 + c.measureText('return group(lines);').width + 12, 196 + 9 * 76 - 38, 24, 46);
  }, next);
  const keys = ink(1500, 878, (c, w, h) => {
    c.lineWidth = 10; c.beginPath(); c.roundRect(6, 6, w - 12, h - 12, 40); c.stroke();
    const rows = [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.7], [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.2], [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.9], [2.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.4], [1.2, 1.2, 1.2, 5.4, 1.2, 1.2, 1.15, 1.15]];
    rows.forEach((row, y) => {
      const total = row.reduce((a, k) => a + k, 0), unit = (w - 200 - (row.length - 1) * 14) / total;
      let x = 100;
      row.forEach((k, i) => { c.fillStyle = (i * 7 + y * 5) % 6 ? '#b0b0b0' : '#f2f2f2'; c.beginPath(); c.roundRect(x, 74 + y * 84, k * unit, 68, 12); c.fill(); x += k * unit + 14; });
    });
    c.lineWidth = 7; c.strokeStyle = '#ccc'; c.beginPath(); c.roundRect(w / 2 - 250, 530, 500, 290, 24); c.stroke();
  }, next);
  const face: Vec = [0, Math.sin(LEAN), Math.cos(LEAN)];
  const glass = (u: number, v: number): Vec => [(u - 0.5) * W, FLOOR + 0.08 + (1 - v) * H * Math.cos(LEAN), BACK - 0.02 - (1 - v) * H * Math.sin(LEAN)];
  const deck = (u: number, v: number): Vec => [(u - 0.5) * W, FLOOR, BACK + v * D];
  for (let i = 0; i < count * 0.6; i++) {
    if (next() < 0.13) { out.add(glass(0.02 + next() * 0.96, 0.02 + next() * 0.96), face, 0.24); continue; }
    const { u, v, strength } = screen(); out.add(glass(u, v), face, 0.3 + 1.15 * strength);
  }
  for (let i = 0; i < count * 0.29; i++) {
    if (next() < 0.16) { out.add(deck(0.01 + next() * 0.98, 0.01 + next() * 0.98), [0, 1, 0], 0.3); continue; }
    const { u, v, strength } = keys(); out.add(deck(u, v), [0, 1, 0], 0.15 + 0.85 * strength);
  }
  // The front and the two sides of the body, and the hinge.
  for (let i = 0; i < count * 0.09; i++) {
    const down = Math.pow(next(), 1.4) * THICK, t = next(), side = next();
    if (side < 0.5) out.add([(t - 0.5) * W, FLOOR - down, BACK + D], [0, 0.25, 1], 1.1 - down * 4);
    else out.add([(side < 0.75 ? -0.5 : 0.5) * W, FLOOR - down, BACK + t * D], [side < 0.75 ? -1 : 1, 0.2, 0.3], 1.1 - down * 4);
  }
  for (let i = 0; i < count * 0.02; i++) { const a = next() * Math.PI; out.add([(next() - 0.5) * W * 0.8, FLOOR + 0.05 + Math.sin(a) * 0.05, BACK + Math.cos(a) * 0.05], [0, 0.6, 0.8], 0.9); }
  return shuffled(out, next).done(count);
}

/** An open volume: panels on both pages, bending into the spine. */
function book(count: number): Cloud {
  const next = random(21), out = new Builder();
  const page = (flip: boolean): Draw => (c, w, h) => {
    const m = w * 0.075, g = w * 0.028;
    const cuts = flip ? [0.33, 0.7] : [0.42, 0.66];
    const rows = [0, ...cuts, 1].map((t) => m + t * (h - 2 * m));
    const tone = (x: number, y: number, a: number, b: number, dir: number) => {
      for (let i = 0; i < 46; i++) for (let j = 0; j < 46; j++) {
        const s = (dir > 0 ? i : 46 - i) / 46;
        c.globalAlpha = 0.55; c.beginPath(); c.arc(x + ((i + (j % 2) / 2) / 46) * a, y + (j / 46) * b, s * 5.6, 0, 7); c.fill();
      }
      c.globalAlpha = 1;
    };
    c.lineWidth = 7;
    for (let r = 0; r < 3; r++) {
      const top = rows[r] + (r ? g / 2 : 0), bottom = rows[r + 1] - (r < 2 ? g / 2 : 0);
      const split = r === 1 ? (flip ? 0.58 : 0.4) : flip === (r === 0) ? 0 : 0.5;
      const spans = split ? [[m, m + (w - 2 * m) * split - g / 2], [m + (w - 2 * m) * split + g / 2, w - m]] : [[m, w - m]];
      spans.forEach(([a, b], i) => {
        c.save();
        c.beginPath(); c.rect(a, top, b - a, bottom - top); c.clip();
        if ((r + i) % 2) tone(a, top, b - a, bottom - top, flip ? 1 : -1);
        else {
          const cx = a + (b - a) * 0.62, cy = top + (bottom - top) * 0.6;
          for (let k = 0; k < 64; k++) {
            const t = (k / 64) * Math.PI * 2;
            c.lineWidth = 1.5 + (k % 5); c.beginPath();
            c.moveTo(cx + Math.cos(t) * 90, cy + Math.sin(t) * 90); c.lineTo(cx + Math.cos(t) * 900, cy + Math.sin(t) * 900); c.stroke();
          }
        }
        const bx = a + (b - a) * (i ? 0.7 : 0.3), by = top + (bottom - top) * 0.34, rx = Math.min(80, (b - a) * 0.24), ry = Math.min(96, (bottom - top) * 0.27);
        c.save(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.ellipse(bx, by, rx + 8, ry + 8, 0, 0, 7); c.fill(); c.restore();
        c.lineWidth = 5; c.beginPath(); c.ellipse(bx, by, rx, ry, 0, 0, 7); c.stroke();
        for (let k = -1; k <= 1; k++) c.fillRect(bx - rx * (k ? 0.45 : 0.62), by + k * ry * 0.34 - 4, rx * (k ? 0.9 : 1.24), 8);
        c.restore();
        c.lineWidth = 7; c.strokeRect(a, top, b - a, bottom - top);
      });
    }
  };
  // The page rises out of the spine and falls towards its outer edge.
  const lift = (t: number) => 0.62 * Math.pow(t, 0.42) * (1 - t * 0.74);
  for (const side of [-1, 1]) {
    const pick = ink(820, 1130, page(side > 0), next);
    const surface: Surface = (u, v) => { const t = side > 0 ? u : 1 - u; return [side * t * 2.25, (0.5 - v) * 3.15, lift(t)]; };
    printed(out, surface, pick, Math.floor(count * 0.43), next, 0.17, 0.16);
    // The edges of the pages underneath.
    for (let i = 0; i < count * 0.07; i++) {
      const depth = Math.floor(next() * 7) / 7;
      const bottom = next() < 0.55, t = bottom ? next() : 1;
      const y = bottom ? -1.575 : (next() - 0.5) * 3.15;
      out.add([side * (t * 2.25 + (bottom ? 0 : depth * 0.05)), y, lift(t) - 0.03 - depth * 0.24 * (0.25 + 0.75 * t)], bottom ? [0, -0.7, 0.7] : [side * 0.7, 0, 0.7], 0.5);
    }
  }
  return shuffled(out, next).done(count);
}

type Outline = [number, number][];
const KING: Outline = [[0.02, 0], [1.02, 0], [1.08, 0.1], [1.06, 0.24], [0.96, 0.33], [0.88, 0.38], [0.92, 0.47], [0.86, 0.6], [0.7, 0.74], [0.56, 0.95],
  [0.46, 1.25], [0.39, 1.65], [0.36, 2.02], [0.4, 2.16], [0.6, 2.2], [0.63, 2.27], [0.5, 2.33], [0.45, 2.39], [0.55, 2.43], [0.55, 2.49], [0.4, 2.55], [0.38, 2.64],
  [0.45, 2.88], [0.56, 3.17], [0.59, 3.25], [0.54, 3.32], [0.34, 3.42], [0.16, 3.48], [0.13, 3.54], [0.02, 3.56]];
const QUEEN: Outline = [[0.02, 0], [0.98, 0], [1.04, 0.1], [1.02, 0.23], [0.92, 0.32], [0.84, 0.37], [0.88, 0.46], [0.82, 0.58], [0.66, 0.73], [0.52, 0.94], [0.42, 1.25], [0.35, 1.65],
  [0.33, 1.95], [0.37, 2.07], [0.56, 2.11], [0.59, 2.18], [0.46, 2.24], [0.42, 2.29], [0.51, 2.33], [0.51, 2.39], [0.36, 2.45], [0.35, 2.54], [0.41, 2.78], [0.53, 3.05], [0.65, 3.26], [0.65, 3.3],
  [0.56, 3.28], [0.44, 3.14], [0.32, 3.2], [0.2, 3.3], [0.1, 3.34], [0.09, 3.38], [0.16, 3.44], [0.18, 3.53], [0.13, 3.62], [0.02, 3.66]];
const ROOK: Outline = [[0.02, 0], [0.86, 0], [0.92, 0.09], [0.9, 0.22], [0.8, 0.3], [0.74, 0.35], [0.77, 0.43], [0.7, 0.55], [0.56, 0.72], [0.48, 0.95], [0.44, 1.3], [0.44, 1.52], [0.49, 1.63],
  [0.61, 1.68], [0.63, 1.75], [0.56, 1.81], [0.6, 1.88], [0.66, 1.96], [0.67, 2.02], [0.67, 2.32], [0.67, 2.38], [0.61, 2.38], [0.5, 2.38], [0.49, 2.34], [0.49, 2.08], [0.45, 2.04], [0.02, 2.03]];
/** The queen's crown rises to eight points, the rook has six battlements. */
const crown = (angle: number, y: number, r: number) => r < 0.45 || y < 3.02 || y < 3.3 - 0.2 * Math.abs(Math.sin(angle * 4));
const battlements = (angle: number, y: number, r: number) => r < 0.47 || y < 2.12 || ((angle * 6) / (Math.PI * 2) + 60) % 1 > 0.34;

/** Turns an outline around its axis, standing at `x, z` on the board. */
function lathe(out: Builder, next: () => number, outline: Outline, count: number, x: number, z: number, keep: (angle: number, y: number, r: number) => boolean = () => true) {
  const at = (t: number): [number, number] => {
    const place = t * (outline.length - 1), i = Math.min(outline.length - 2, place | 0), f = place - i;
    const p = (k: number) => outline[Math.max(0, Math.min(outline.length - 1, k))];
    const [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    const s = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3);
    return [Math.max(0.01, s(0)), s(1)];
  };
  // Walk the outline in small steps and weigh each by the area it sweeps, so the points are spread evenly.
  const steps = 900, area: number[] = [];
  let total = 0;
  for (let i = 0; i < steps; i++) {
    const a = at(i / steps), b = at((i + 1) / steps);
    total += Math.hypot(b[0] - a[0], b[1] - a[1]) * (a[0] + 0.05);
    area.push(total);
  }
  for (let made = 0; made < count;) {
    const wanted = next() * total;
    let low = 0, high = steps - 1;
    while (low < high) { const m = (low + high) >> 1; if (area[m] < wanted) low = m + 1; else high = m; }
    const t = (low + next()) / steps;
    const [r, y] = at(t), [r2, y2] = at(Math.min(1, t + 0.0008));
    const length = Math.hypot(r2 - r, y2 - y) || 1, nr = (y2 - y) / length, ny = -(r2 - r) / length;
    // The side that faces the visitor gets most of the grains.
    const angle = next() * Math.PI + (next() < 0.68 ? 0 : Math.PI);
    if (!keep(angle, y, r)) continue;
    made++;
    out.add([x + Math.cos(angle) * r * SLIM, y - GROUND, z + Math.sin(angle) * r * SLIM], [Math.cos(angle) * nr, ny, Math.sin(angle) * nr], 1.4);
  }
}

/** A Staunton king and queen with a rook on either side. */
const GROUND = 1.86, SLIM = 0.88;
function king(count: number): Cloud {
  const next = random(3), out = new Builder(), x = 0.88, z = -0.4;
  lathe(out, next, ROOK, count * 0.17, -2.08, 0.85, battlements);
  lathe(out, next, ROOK, count * 0.17, 2.08, 0.85, battlements);
  lathe(out, next, QUEEN, count * 0.3, -0.95, -0.4, crown);
  lathe(out, next, KING, count * 0.33, x, z);
  const block = (w: number, h: number, d: number, y: number, n: number) => {
    for (let i = 0; i < n; i++) {
      const pick = next() * (w * h * 2 + d * h * 2 + w * d * 2), a = next() - 0.5, b = next() - 0.5, s = next() < 0.5 ? -1 : 1, cy = Math.cos(0.5), sy = Math.sin(0.5);
      const [p, m]: [Vec, Vec] = pick < w * h * 2 ? [[a * w, b * h, (s * d) / 2], [0, 0, s]] : pick < w * h * 2 + d * h * 2 ? [[(s * w) / 2, b * h, a * d], [s, 0, 0]] : [[a * w, (s * h) / 2, b * d], [0, s, 0]];
      out.add([x + p[0] * cy + p[2] * sy, y + p[1] - GROUND, z - p[0] * sy + p[2] * cy], [m[0] * cy + m[2] * sy, m[1], -m[0] * sy + m[2] * cy], 1);
    }
  };
  block(0.13, 0.5, 0.11, 3.79, count * 0.017);
  block(0.38, 0.13, 0.11, 3.83, count * 0.013);
  return shuffled(out, next).done(count);
}

interface Sheet { width: number; height: number; at: Vec; share: number; draw: Draw; dim?: number }
/** Flat sheets in front of each other, nearest first. Points cannot hide each other, so whatever a nearer sheet covers is left out. */
function sheets(count: number, seed: number, [pitch, yaw]: [number, number], list: Sheet[]): Cloud {
  const next = random(seed), out = new Builder();
  const eye: Vec = [-Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw)];
  const covered = (p: Vec, index: number) => {
    for (let f = 0; f < index; f++) {
      const { at, width, height } = list[f], t = (at[2] - p[2]) / eye[2];
      if (Math.abs(p[0] + eye[0] * t - at[0]) < width / 2 + 0.03 && Math.abs(p[1] + eye[1] * t - at[1]) < height / 2 + 0.03) return true;
    }
    return false;
  };
  list.forEach(({ width, height, at, share, draw, dim = 1 }, s) => {
    const pick = ink(Math.round(width * 320), Math.round(height * 320), draw, next), wanted = count * share;
    for (let made = 0, tries = 0; made < wanted && tries < count * 2; tries++) {
      const plain = next() < 0.18, spot = plain ? { u: next(), v: next(), strength: 0 } : pick();
      const p: Vec = [at[0] + (spot.u - 0.5) * width, at[1] + (0.5 - spot.v) * height, at[2]];
      if (covered(p, s)) continue;
      out.add(p, [-0.25, 0.3, 0.92], (plain ? 0.2 : 0.3 + 0.7 * spot.strength) * dim);
      made++;
    }
  });
  return shuffled(out, next).done(count);
}
const outline = (c: OffscreenCanvasRenderingContext2D, w: number, h: number, radius = 26, line = 9) => { c.lineWidth = line; c.beginPath(); c.roundRect(line * 0.7, line * 0.7, w - line * 1.4, h - line * 1.4, radius); c.stroke(); };

const STACK_TILT: [number, number] = [-0.08, -0.46];
function stack(count: number): Cloud {
  const layout = (front: boolean): Draw => (c, w, h) => {
    outline(c, w, h);
    const m = w * 0.11, bar = (y: number, x0: number, x1: number, t: number) => c.fillRect(m + x0 * (w - 2 * m), y * h, (x1 - x0) * (w - 2 * m), t);
    if (!front) { for (let i = 0; i < 27; i++) bar(0.08 + i * 0.032, 0, i % 6 === 5 ? 0.8 : 1, 10); return; }
    bar(0.085, 0, 0.6, 38); c.fillStyle = '#999'; bar(0.14, 0, 0.36, 13);
    c.fillStyle = '#5a5a5a'; c.fillRect(m, h * 0.195, w - 2 * m, h * 0.27);
    c.strokeStyle = '#fff'; c.lineWidth = 11; c.beginPath();
    [0.42, 0.35, 0.38, 0.29, 0.32, 0.23].forEach((y, i) => c.lineTo(m + ((i + 0.3) / 5.6) * (w - 2 * m), y * h)); c.stroke();
    c.fillStyle = '#ccc';
    for (let i = 0; i < 11; i++) { const y = 0.525 + i * 0.037; bar(y, 0, i % 5 === 4 ? 0.3 : 0.46, 13); bar(y, 0.54, i % 6 === 5 ? 0.8 : 1, 13); }
  };
  return sheets(count, 11, STACK_TILT, [0, 1, 2, 3, 4].map((s) => (
    { width: 2.5, height: 3.3, at: [(s - 2) * 0.33 - 0.05, (s - 2) * 0.2, -s * 0.42 + 0.8], share: s ? 0.09 : 0.64, draw: layout(s === 0), dim: 1 - s * 0.13 })));
}

/** A desktop with the Start menu and a terminal floating in front of it. */
const WINDOW_TILT: [number, number] = [-0.07, 0.4];
function desktop(count: number): Cloud {
  const terminal: Draw = (c, w, h) => {
    outline(c, w, h, 22);
    c.fillStyle = '#888'; c.fillRect(0, 74, w, 5); c.fillStyle = '#fff';
    c.font = '600 34px ui-monospace, Consolas, monospace'; c.fillText('Terminal', 30, 52);
    c.lineWidth = 5;
    c.beginPath(); c.moveTo(w - 184, 42); c.lineTo(w - 156, 42); c.rect(w - 122, 28, 26, 26); c.moveTo(w - 62, 28); c.lineTo(w - 36, 54); c.moveTo(w - 36, 28); c.lineTo(w - 62, 54); c.stroke();
    c.font = '600 47px ui-monospace, Consolas, monospace';
    ['C:\\> npm run dev', '  ready in 214 ms', 'C:\\> start edge', 'C:\\> _'].forEach((line, i) => { c.fillStyle = i === 1 ? '#888' : '#fff'; c.fillText(line, 34, 152 + i * 74); });
  };
  const menu: Draw = (c, w, h) => {
    outline(c, w, h, 30);
    c.lineWidth = 5; c.beginPath(); c.roundRect(36, 40, w - 72, 50, 25); c.stroke();
    for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) {
      const px = 46 + x * ((w - 92 - 62) / 3), py = 130 + y * 106;
      c.fillStyle = ['#fff', '#9a9a9a', '#ccc', '#777'][(x * 2 + y * 3) % 4]; c.beginPath(); c.roundRect(px, py, 62, 62, 14); c.fill();
      c.fillStyle = '#777'; c.fillRect(px + 6, py + 74, 50, 7);
    }
    c.fillStyle = '#999'; c.beginPath(); c.arc(64, h - 52, 20, 0, 7); c.fill(); c.fillRect(98, h - 58, 110, 11);
  };
  const back: Draw = (c, w, h) => {
    outline(c, w, h, 26, 11);
    c.save(); c.translate(w * 0.56, h * 0.52);
    // The folded ribbons of the wallpaper.
    for (let i = 0; i < 9; i++) for (let k = 0; k < 9; k++) {
      c.save(); c.rotate((i / 9) * Math.PI * 2 + k * 0.035);
      c.strokeStyle = `rgb(${225 - k * 21} ${225 - k * 21} ${225 - k * 21})`; c.lineWidth = 5; c.beginPath(); c.ellipse(128 + k * 7, 0, 182 - k * 5, 98 - k * 9, 0.35, Math.PI * 1.02, Math.PI * 1.98); c.stroke(); c.restore();
    }
    c.restore();
    c.clearRect(12, h - 78, w - 24, 66); c.fillStyle = '#777'; c.fillRect(12, h - 80, w - 24, 5);
    for (let i = 0; i < 5; i++) { c.fillStyle = '#999'; c.beginPath(); c.roundRect(44, 44 + i * 118, 52, 52, 10); c.fill(); c.fillStyle = '#555'; c.fillRect(40, 106 + i * 118, 60, 7); }
    c.fillStyle = '#fff'; const x = w / 2 - 150, y = h - 62;
    for (const [a, b] of [[0, 0], [21, 0], [0, 21], [21, 21]]) c.fillRect(x + a, y + b, 18, 18);
    c.fillStyle = '#999'; for (let i = 0; i < 5; i++) { c.beginPath(); c.roundRect(x + 66 + i * 58, y, 38, 38, 8); c.fill(); }
  };
  return sheets(count, 17, WINDOW_TILT, [
    { width: 2.35, height: 1.35, at: [0.95, -0.85, 1.05], share: 0.26, draw: terminal },
    { width: 1.5, height: 1.72, at: [-0.85, 0.02, 0.5], share: 0.2, draw: menu },
    { width: 4.5, height: 2.8, at: [0, 0.15, -0.35], share: 0.54, draw: back, dim: 0.85 },
  ]);
}

/** A page on which every line of text has been found, one word up close, and the answer in code. */
const SCAN_TILT: [number, number] = [-0.07, 0.42];
function scan(count: number): Cloud {
  const page: Draw = (c, w, h) => {
    outline(c, w, h, 30, 12);
    c.fillStyle = '#fff'; c.font = '800 112px Arial, sans-serif'; c.fillText('Chapter 1', 78, 190);
    c.strokeStyle = '#aaa'; c.lineWidth = 6; c.strokeRect(54, 86, c.measureText('Chapter 1').width + 48, 132);
    [0.98, 0.9, 0.96, 0.55, 0, 0.94, 0.99, 0.88, 0.97, 0.4].forEach((length, i) => {
      if (!length) return;
      const y = 292 + i * 78, wide = length * (w - 156);
      c.strokeStyle = '#8a8a8a'; c.lineWidth = 4; c.strokeRect(62, y - 14, wide + 32, 52);
      let x = 78;
      for (let k = 0; x < 78 + wide - 20; k++) { const word = Math.min(78 + wide - x, 60 + ((k * 53 + i * 37) % 90)); c.fillStyle = '#eee'; c.fillRect(x, y, word, 24); x += word + 18; }
    });
  };
  const lens: Draw = (c, w, h) => {
    c.lineWidth = 15; c.lineCap = 'round'; const m = 14, s = 84;
    for (const [x, y, a, b] of [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]]) { c.beginPath(); c.moveTo(x + a * s, y); c.lineTo(x, y); c.lineTo(x, y + b * s); c.stroke(); }
    c.fillStyle = '#fff'; c.font = '800 250px Arial, sans-serif'; c.textAlign = 'center'; c.fillText('text', w / 2, h * 0.68);
  };
  const answer: Draw = (c, w, h) => {
    outline(c, w, h, 28);
    c.font = '600 47px ui-monospace, Consolas, monospace';
    ['{', '  text: "Chapter 1",', '  confidence: 0.98,', '  left: 58, top: 86', '}'].forEach((line, i) => { c.fillStyle = i === 1 ? '#fff' : '#b5b5b5'; c.fillText(line, 34, 74 + i * 62); });
  };
  return sheets(count, 71, SCAN_TILT, [
    { width: 2.6, height: 1.5, at: [1.0, -1.2, 1.05], share: 0.24, draw: answer },
    { width: 2.0, height: 1.25, at: [-1.05, 0.55, 0.85], share: 0.2, draw: lens },
    { width: 3.1, height: 4.1, at: [0, 0.1, -0.25], share: 0.56, draw: page, dim: 0.85 },
  ]);
}

/** A phone with a scanned meal, and the day's numbers beside it. */
const PHONE_TILT: [number, number] = [-0.07, -0.4];
function phone(count: number): Cloud {
  const meal: Draw = (c, w, h) => {
    outline(c, w, h, 84, 15);
    c.beginPath(); c.arc(w / 2, 58, 15, 0, 7); c.fill();
    c.fillRect(w * 0.28, 112, w * 0.44, 20);
    const m = 48, top = 172, tall = 400;
    c.fillStyle = '#555'; c.beginPath(); c.roundRect(m, top, w - 2 * m, tall, 26); c.fill();
    const cx = w / 2, cy = top + tall / 2;
    c.save(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(cx, cy, 170, 0, 7); c.fill(); c.restore();
    c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); c.arc(cx, cy, 160, 0, 7); c.stroke(); c.lineWidth = 4; c.beginPath(); c.arc(cx, cy, 124, 0, 7); c.stroke();
    c.fillStyle = '#ddd'; c.beginPath(); c.ellipse(cx - 34, cy + 6, 62, 48, 0.4, 0, 7); c.fill();
    c.fillStyle = '#888'; c.beginPath(); c.ellipse(cx + 48, cy - 34, 42, 34, -0.5, 0, 7); c.fill();
    c.fillStyle = '#fff'; for (const [x, y] of [[40, 46], [66, 26], [18, 74]]) { c.beginPath(); c.arc(cx + x, cy + y, 17, 0, 7); c.fill(); }
    for (let i = 0; i < 4; i++) {
      const y = 634 + i * 112;
      c.strokeStyle = '#fff'; c.lineWidth = 9; c.beginPath(); c.arc(92, y + 34, 32, -1.57, -1.57 + [5.2, 3.9, 2.6, 1.7][i]); c.stroke();
      c.fillStyle = '#fff'; c.fillRect(152, y + 14, [230, 180, 260, 150][i], 15); c.fillStyle = '#777'; c.fillRect(152, y + 46, [150, 200, 120, 170][i], 10);
    }
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(m, h - 178, w - 2 * m, 74, 37); c.fill();
  };
  const ring: Draw = (c, w, h) => {
    outline(c, w, h, 34);
    const cx = w / 2, cy = h / 2;
    ([[0, 2.6, '#fff'], [2.75, 1.5, '#999'], [4.4, 1.7, '#666']] as const).forEach(([from, size, colour]) => { c.strokeStyle = colour; c.lineWidth = 44; c.beginPath(); c.arc(cx, cy, 116, from - 1.57, from - 1.57 + size); c.stroke(); });
    c.fillStyle = '#fff'; c.font = '700 62px Arial, sans-serif'; c.textAlign = 'center'; c.fillText('88%', cx + 4, cy + 22);
  };
  const week: Draw = (c, w, h) => {
    outline(c, w, h, 34);
    c.fillRect(40, 42, 190, 17);
    [0.5, 0.74, 0.42, 0.9, 0.66, 0.8, 0.34].forEach((v, i) => { c.fillStyle = i === 3 ? '#fff' : '#888'; const tall = v * (h - 140); c.beginPath(); c.roundRect(44 + i * ((w - 88 - 40) / 6), h - 40 - tall, 40, tall, 10); c.fill(); });
  };
  return sheets(count, 29, PHONE_TILT, [
    { width: 1.4, height: 1.35, at: [1.1, 0.95, 0.9], share: 0.2, draw: ring },
    { width: 1.75, height: 1.2, at: [-1.0, -1.15, 0.75], share: 0.18, draw: week },
    { width: 1.95, height: 4.05, at: [0, 0, 0], share: 0.62, draw: meal },
  ]);
}

/** A paper plane and the line it has flown. */
function plane(count: number): Cloud {
  const next = random(41), out = new Builder();
  const nose: Vec = [2.2, 0.35, 0], fold: Vec = [-1.15, 0.28, 0], keel: Vec = [-0.95, -0.62, 0];
  const wing = (side: number): Vec => [-1.55, 0.62, side * 1.5], crease = (side: number): Vec => [-1.15, 0.28, side * 0.12];
  const mix = (a: Vec, b: Vec, c: Vec, u: number, v: number): Vec => [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * u + (c[k] - a[k]) * v) as Vec;
  const face = (a: Vec, b: Vec, c: Vec, share: number, tone: number) => {
    const x: Vec = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], y: Vec = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n: Vec = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], size = Math.hypot(...n) || 1;
    const normal: Vec = [n[0] / size, n[1] / size, n[2] / size];
    for (let i = 0; i < count * share; i++) {
      if (next() < 0.3) {
        const t = next(), edge = (next() * 3) | 0;
        const p = edge === 0 ? mix(a, b, c, t, 0) : edge === 1 ? mix(a, b, c, 0, t) : mix(a, b, c, t, 1 - t);
        out.add([p[0] + (next() - 0.5) * 0.02, p[1] + (next() - 0.5) * 0.02, p[2] + (next() - 0.5) * 0.02], normal, 1.15);
      } else {
        let u = next(), v = next();
        if (u + v > 1) { u = 1 - u; v = 1 - v; }
        out.add(mix(a, b, c, u, v), normal, tone);
      }
    }
  };
  face(nose, crease(1), wing(1), 0.36, 0.72);
  face(nose, crease(-1), wing(-1), 0.27, 0.5);
  face(nose, fold, keel, 0.17, 0.3);
  // The dashed line behind it, with one loop.
  for (let i = 0; i < count * 0.2; i++) {
    const t = next();
    if ((t * 26) % 1 > 0.55) continue;
    const loop = Math.min(1, Math.max(0, (t - 0.28) / 0.4)), angle = loop * Math.PI * 2;
    const x = -1.35 - t * 3.6 + Math.sin(angle) * 0.75, y = 0.05 - t * 1.0 + (1 - Math.cos(angle)) * 0.62;
    out.add([x + (next() - 0.5) * 0.035, y + (next() - 0.5) * 0.035, (next() - 0.5) * 0.035], [0, 0, 1], 0.75);
  }
  return shuffled(out, next).done(count);
}

/** A graduation cap. */
const CAP_TILT: [number, number] = [0.42, 0.22];
function cap(count: number): Cloud {
  const next = random(53), out = new Builder(), [pitch, yaw] = CAP_TILT;
  const eye: Vec = [-Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw)];
  const reach = 2.15, top = 0.55;
  const underBoard = (p: Vec) => { const t = (top - 0.13 - p[1]) / eye[1]; return Math.abs(p[0] + eye[0] * t) + Math.abs(p[2] + eye[2] * t) < reach; };
  const corners: Vec[] = [[reach, top, 0], [0, top, reach], [-reach, top, 0], [0, top, -reach]];
  for (let i = 0; i < count * 0.46; i++) {
    const a = next() - 0.5, b = next() - 0.5;
    out.add([(a + b) * reach, top, (a - b) * reach], [0, 1, 0], 0.55);
  }
  for (let i = 0; i < count * 0.13; i++) {
    // The rim: bright along the top, darker down the two sides that face us.
    const k = (next() * 4) | 0, [a, b] = [corners[k], corners[(k + 1) % 4]], t = next(), down = k < 2 && next() < 0.6 ? next() * 0.13 : 0;
    const n: Vec = [(a[0] + b[0]) / (2 * reach) * 1.4, 0, (a[2] + b[2]) / (2 * reach) * 1.4];
    out.add([a[0] + (b[0] - a[0]) * t, top - down, a[2] + (b[2] - a[2]) * t], down ? n : [0, 0.7, 0.7], down ? 0.75 : 1.5);
  }
  for (let made = 0, tries = 0; made < count * 0.27 && tries < count * 4; tries++) {
    const angle = next() * Math.PI * 2, v = next(), r = 1.12 + v * 0.08, p: Vec = [Math.cos(angle) * r, top - 0.13 - v * 1.12, Math.sin(angle) * r], n: Vec = [Math.cos(angle), 0, Math.sin(angle)];
    if (n[0] * eye[0] + n[2] * eye[2] < -0.02 || underBoard(p)) continue;
    out.add(p, n, v > 0.9 ? 1.4 : 0.85); made++;
  }
  for (let i = 0; i < count * 0.14; i++) {
    const t = next();
    if (t < 0.08) { const a = next() * 6.28, r = Math.sqrt(next()) * 0.12; out.add([Math.cos(a) * r, top + 0.06, Math.sin(a) * r], [0, 1, 0], 1.6); continue; }
    // The cord runs to the front corner and hangs over it.
    const along = (t - 0.08) / 0.92, corner: Vec = [0.95, top + 0.02, 1.16], jitter = () => (next() - 0.5) * 0.04;
    if (along < 0.25) { const s = along / 0.25; out.add([corner[0] * s + jitter(), top + 0.03, corner[2] * s + jitter()], [0, 0.6, 0.8], 1.5); }
    else if (along < 0.42) { const s = (along - 0.25) / 0.17; out.add([corner[0] + jitter(), corner[1] - s * 0.85, corner[2] + 0.04 + jitter()], [0, 0, 1], 1.5); }
    else { const s = (along - 0.42) / 0.58, a = next() * 6.28, r = 0.05 + s * 0.13; out.add([corner[0] + Math.cos(a) * r, corner[1] - 0.85 - s * 0.6, corner[2] + 0.04 + Math.sin(a) * r], [Math.cos(a), 0, Math.sin(a)], 0.7 + ((a * 9) % 1) * 0.9); }
  }
  return shuffled(out, next).done(count);
}

/** A star with raised ridges. */
function star(count: number): Cloud {
  const next = random(61), out = new Builder();
  const rim = (k: number): Vec => { const r = k % 2 ? 0.92 : 2.15, a = Math.PI / 2 + (k * Math.PI) / 5; return [Math.cos(a) * r, Math.sin(a) * r, 0]; };
  const peak: Vec = [0, 0, 0.72];
  for (let k = 0; k < 10; k++) {
    const a = rim(k), b = rim(k + 1);
    const x: Vec = [a[0] - peak[0], a[1] - peak[1], a[2] - peak[2]], y: Vec = [b[0] - peak[0], b[1] - peak[1], b[2] - peak[2]];
    const n: Vec = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], size = Math.hypot(...n);
    const normal: Vec = [n[0] / size, n[1] / size, n[2] / size];
    for (let i = 0; i < count / 10; i++) {
      let u = next(), v = next();
      const line = next();
      if (line < 0.1) { v = 0; u = Math.sqrt(u); } else if (line < 0.2) v = 1 - u; else if (u + v > 1) { u = 1 - u; v = 1 - v; }
      const off = line < 0.2 ? (next() - 0.5) * 0.03 : 0;
      out.add([peak[0] + x[0] * u + y[0] * v + off, peak[1] + x[1] * u + y[1] * v + off, peak[2] + x[2] * u + y[2] * v], normal, line < 0.2 ? 1.5 : 1);
    }
  }
  return shuffled(out, next).done(count);
}

const PEDESTAL: Outline = [[0.02, 0], [0.98, 0], [1.02, 0.07], [0.98, 0.15], [0.7, 0.22], [0.36, 0.34], [0.22, 0.56], [0.18, 0.9], [0.17, 1.3], [0.2, 1.42], [0.28, 1.46], [0.28, 1.72], [0.2, 1.78], [0.02, 1.8]];
/** A satellite dish on its stand. */
function dish(count: number): Cloud {
  const next = random(97), out = new Builder(), R = 1.86, CURVE = 0.215, FOCUS = 1.25;
  const up = 0.5, aside = -0.5, [cu, su, ca, sa] = [Math.cos(up), Math.sin(up), Math.cos(aside), Math.sin(aside)];
  // The bowl is made looking straight ahead, then raised and turned.
  const aim = ([x, y, z]: Vec): Vec => { const y1 = y * cu + z * su, z1 = -y * su + z * cu; return [x * ca + z1 * sa, y1, -x * sa + z1 * ca]; };
  const add = (p: Vec, n: Vec, light: number) => { const [x, y, z] = aim(p); out.add([x + 0.1, y + 0.32, z + 0.2], aim(n), light); };
  lathe(out, next, PEDESTAL, count * 0.2, 0.1, -0.1);
  for (let i = 0; i < count * 0.6; i++) {
    const part = next();
    let r = R * Math.sqrt(next()), a = next() * Math.PI * 2, light = 0.92;
    // Twelve ribs, three rings and a bright rim divide the bowl into panels.
    if (part < 0.13) { a = ((next() * 12) | 0) * (Math.PI / 6) + ((next() - 0.5) * 0.02) / Math.max(0.15, r / R); light = 1.7; }
    else if (part < 0.2) { r = R * [0.36, 0.68, 0.68][(next() * 3) | 0] + (next() - 0.5) * 0.02; light = 1.7; }
    else if (part < 0.29) { r = R - next() * 0.05; light = 1.9; }
    const back = part > 0.72, s = back ? -1 : 1, slope = 2 * CURVE * r, long = Math.hypot(slope, 1);
    add([Math.cos(a) * r, Math.sin(a) * r, CURVE * r * r - (back ? 0.07 : 0)], [(-Math.cos(a) * slope * s) / long, (-Math.sin(a) * slope * s) / long, s / long], light);
  }
  const rod = (from: Vec, to: Vec, wide: number, wide2: number, n: number, light: number) => {
    const d: Vec = [to[0] - from[0], to[1] - from[1], to[2] - from[2]], long = Math.hypot(...d);
    const side: Vec = Math.abs(d[2]) > long * 0.9 ? [1, 0, 0] : [d[1] / long, -d[0] / long, 0], size = Math.hypot(...side), e: Vec = [side[0] / size, side[1] / size, side[2] / size];
    const f: Vec = [(d[1] * e[2] - d[2] * e[1]) / long, (d[2] * e[0] - d[0] * e[2]) / long, (d[0] * e[1] - d[1] * e[0]) / long];
    for (let i = 0; i < n; i++) {
      const t = next(), a = next() * Math.PI * 2, w = wide + (wide2 - wide) * t, m: Vec = [0, 1, 2].map((k) => e[k] * Math.cos(a) + f[k] * Math.sin(a)) as Vec;
      add([0, 1, 2].map((k) => from[k] + d[k] * t + m[k] * w) as Vec, m, light);
    }
  };
  const rim = CURVE * R * R;
  for (const a of [Math.PI / 2, Math.PI * (7 / 6), Math.PI * (11 / 6)]) rod([Math.cos(a) * R * 0.97, Math.sin(a) * R * 0.97, rim], [0, 0, FOCUS + 0.12], 0.028, 0.028, count * 0.022, 1.6);
  rod([0, 0, FOCUS - 0.16], [0, 0, FOCUS + 0.26], 0.2, 0.12, count * 0.05, 1.5);
  rod([0, 0, -0.62], [0, 0, -0.02], 0.2, 0.42, count * 0.05, 1.1);
  return shuffled(out, next).done(count);
}

/** A portrait. The picture holds the photo on the left and, on the right, how near each point was to the camera (black is not part of it). */
async function portrait(count: number): Promise<Cloud> {
  const bitmap = await createImageBitmap(await (await fetch('/portrait.webp')).blob());
  const w = bitmap.width / 2, h = bitmap.height, canvas = new OffscreenCanvas(w * 2, h), c = canvas.getContext('2d', { willReadFrequently: true })!;
  c.drawImage(bitmap, 0, 0);
  const { data } = c.getImageData(0, 0, w * 2, h), next = random(113), out = new Builder();
  const tone = (x: number, y: number) => data[(y * w * 2 + x) * 4] / 255, near = (x: number, y: number) => data[(y * w * 2 + x + w) * 4] / 255;
  const wide = 4.55, unit = wide / w;
  for (let made = 0, tries = 0; made < count && tries < count * 40; tries++) {
    const px = next() * w, py = next() * h, x = px | 0, y = py | 0, z = near(x, y);
    if (z < 0.07) continue;
    // The face gets most of the grains. Towards the lower edge they thin out and drift away.
    const face = y < h * 0.48 ? 1 : 0.4, end = Math.max(0, (y / h - 0.62) / 0.38);
    if (next() > face * (1 - end) ** 1.5) continue;
    const loose = end * end * (next() < 0.35 ? 1 : 0.12), away = () => (next() - 0.5) * loose * 1.1;
    out.add([(px - w / 2) * unit + away(), (h * 0.47 - py) * unit - Math.abs(away()), (z - 0.6) * 1.5 + away()], [0, 0, 1], tone(x, y));
    made++;
  }
  return shuffled(out, next).done(count);
}

/** Mixes the points, so that each one's place in the list says nothing about where it sits. */
function shuffled(out: Builder, next: () => number): Builder {
  const mixed = new Builder(), order = out.light.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { const j = (next() * (i + 1)) | 0; [order[i], order[j]] = [order[j], order[i]]; }
  for (const i of order) mixed.add([out.position[i * 3], out.position[i * 3 + 1], out.position[i * 3 + 2]], [out.normal[i * 3], out.normal[i * 3 + 1], out.normal[i * 3 + 2]], out.light[i]);
  return mixed;
}

const BUILD: Record<ShapeName, (count: number) => Cloud | Promise<Cloud>> = { code, book, king, stack, window: desktop, phone, plane, cap, star, scan, dish, portrait };

addEventListener('message', async ({ data }: MessageEvent<{ name: ShapeName; count: number }>) => {
  let cloud: Cloud;
  // Without its picture there is no portrait, but the other objects still follow.
  try { cloud = await BUILD[data.name](data.count); } catch { postMessage({ name: data.name }); return; }
  postMessage({ name: data.name, ...cloud }, { transfer: [cloud.position.buffer, cloud.normal.buffer, cloud.light.buffer] });
});
