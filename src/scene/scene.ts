// One canvas behind the page. Each `[data-shape]` element is a stage: its object follows the element,
// comes together while the stage scrolls into view and comes apart when it leaves.
// When the attribute changes, every grain travels to its place in the new object.
import { LOOKS, type ShapeName } from './looks';

const VERTEX = `#version 300 es
precision highp float;
in vec3 position; in vec3 normal; in float light;
in vec3 position2; in vec3 normal2; in float light2;
uniform mat3 turn; uniform vec2 centre, view, pointer;
uniform float scale, size, gather, time, flat_, morph, cover, photo, invert;
out float glow; out float near;
float hash(float n) { return fract(sin(n * 78.233) * 43758.5453); }
void main() {
  float id = float(gl_VertexID);
  float a = hash(id + 1.), b = hash(id + 2.7), c = hash(id + 5.1);
  // Points arrive one after another rather than all at once.
  float g = smoothstep(0., 1., clamp(gather * 1.6 - a * .6, 0., 1.));
  float away = 1. - g;
  float change = smoothstep(0., 1., clamp(morph * 1.7 - c * .7, 0., 1.)), midway = sin(change * 3.14159);
  vec3 p = mix(position, position2, change);
  float turnBy = midway * (a - .5) * 1.8;
  p.xz = mat2(cos(turnBy), sin(turnBy), -sin(turnBy), cos(turnBy)) * p.xz;
  p += midway * vec3(cos(b * 6.2831), (c - .5) * 1.6, sin(b * 6.2831)) * (.2 + .7 * a);
  p.z += flat_ * .055 * sin(p.x * 1.5 + time * .7) * sin(p.y * .9 - time * .5);
  float angle = b * 6.2831 + away * 2.4;
  vec3 drift = vec3(cos(angle) * (1. + 3. * c), (a - .5) * 5., sin(angle) * (1. + 3. * c));
  p = mix(p, p * (1. + away * .5) + drift * 1.15, away * away);
  p = turn * p;
  vec3 n = turn * normalize(mix(normal, normal2, change) + vec3(0., 0., .001));
  vec3 page = n.z < 0. ? -n : n;
  float depth = 9. / (9. - p.z);
  vec2 pixel = centre + p.xy * vec2(1., -1.) * scale * depth;
  // The pointer parts the cloud slightly.
  vec2 off = pixel - pointer; float d = length(off) / (scale * .85);
  pixel += normalize(off + .001) * scale * .16 * exp(-d * d * 2.5) * (.35 + c);
  gl_Position = vec4(pixel / view * vec2(2., -2.) + vec2(-1., 1.), -p.z / 14., 1.);
  vec3 key = normalize(vec3(-.55, .75, .7)), side = normalize(vec3(.95, .1, .05));
  float lit = mix(
    .035 + 1.05 * pow(max(dot(n, key), 0.), 1.5) + .42 * pow(max(dot(n, side), 0.), 3.) + .9 * pow(max(dot(n, normalize(key + vec3(0., 0., 1.))), 0.), 36.),
    .38 + .75 * pow(max(dot(page, key), 0.), 1.6), flat_);
  float focus = 1. - smoothstep(.6, 3.4, abs(p.z - .4)) * .45;
  glow = mix(light, light2, change) * lit * focus * smoothstep(0., .35, g) * mix(.75, 1.1, c);
  if (photo > .5) glow = (invert > .5 ? .04 + 1.12 * pow(1. - light, 1.75) : .17 + .95 * pow(light, 1.1)) * smoothstep(0., .35, g) * mix(.86, 1.1, c);
  near = depth;
  gl_PointSize = size * depth * mix(.8, 1.25, b) * (1. + away * .5);
  // The first pass of a solid object draws larger, invisible grains just under the surface that hide whatever is behind them.
#ifdef COVER
  gl_PointSize *= cover * 3.6;
  gl_Position.z += .013;
#endif
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in float glow; in float near; out vec4 colour;
uniform vec3 bright, dim; uniform float invert;
void main() {
  float r = length(gl_PointCoord - .5);
#ifdef COVER
  if (r > .5) discard;
  colour = vec4(0.);
  return;
#endif
  if (r > .5 || glow < (invert > .5 ? .16 : .012)) discard;
  float g = min(glow, 1.);
  float edge = smoothstep(.5, .3, r);
  colour = invert > .5 ? vec4(mix(dim, bright, g), edge * clamp(.12 + g, 0., 1.)) : vec4(mix(dim, bright, g), edge * clamp(g * 1.5, 0., 1.));
}`;

/** Dark and pale ink for objects without colours of their own in the light theme. */
const INK = [[0.07, 0.08, 0.1], [0.62, 0.65, 0.7]];

/** The opening goes through its objects quickly, so they are made first. */
const ORDER: ShapeName[] = ['code', 'king', 'book', 'scan', 'stack', 'phone', 'star', 'portrait', 'window', 'dish', 'cap', 'plane'];

export function startScene(canvas: HTMLCanvasElement): (() => void) | null {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  /** `cover` builds the pass that only hides. A program of its own, because some drivers apply a uniform changed between two draws one draw late. */
  const build = (cover: boolean) => {
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, cover ? source.replace('\n', '\n#define COVER\n') : source); gl.compileShader(shader); gl.attachShader(program, shader);
    }
    ['position', 'normal', 'light', 'position2', 'normal2', 'light2'].forEach((name, i) => gl.bindAttribLocation(program, i, name));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(program)); return null; }
    return { program, u: Object.fromEntries(['turn', 'centre', 'view', 'pointer', 'scale', 'size', 'gather', 'time', 'flat_', 'morph', 'bright', 'dim', 'invert', 'cover', 'photo'].map((n) => [n, gl.getUniformLocation(program, n)])) };
  };
  const paint = build(false), hide = build(true);
  if (!paint || !hide) return null;

  const small = innerWidth < 860;
  const count = small ? 50_000 : 160_000;
  const grains = new Map<ShapeName, WebGLBuffer[]>(), pairs = new Map<string, WebGLVertexArrayObject>();
  const maker = new Worker(new URL('./shapes.worker.ts', import.meta.url), { type: 'module' });
  // One object is built at a time: what is on screen first, then the others in the order they are likely to be seen.
  const asked = new Set<ShapeName>(), later = [...ORDER];
  let busy = false, urgent: ShapeName | undefined;
  const makeNext = () => {
    const name = urgent ?? later.find((n) => !asked.has(n));
    urgent = undefined; busy = !!name;
    if (name) { asked.add(name); maker.postMessage({ name, count }); }
  };
  const ask = (name: ShapeName) => { if (!asked.has(name)) { urgent = name; if (!busy) makeNext(); } };
  maker.onmessage = ({ data }) => {
    makeNext();
    if (!data.position) return;
    grains.set(data.name, [data.position, data.normal, data.light].map((values: Float32Array) => {
      const buffer = gl.createBuffer();
      gl.bindVertexArray(null);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
      return buffer;
    }));
    wake();
  };
  /** The two objects a stage is moving between, ready to draw. */
  const pair = (from: ShapeName, to: ShapeName) => {
    const key = `${from} ${to}`, ready = pairs.get(key);
    if (ready) return ready;
    const object = gl.createVertexArray();
    gl.bindVertexArray(object);
    [...grains.get(from)!, ...grains.get(to)!].forEach((buffer, i) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, i % 3 === 2 ? 1 : 3, gl.FLOAT, false, 0, 0);
    });
    pairs.set(key, object);
    return object;
  };

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stages = [...document.querySelectorAll<HTMLElement>('[data-shape]')].map((element) => ({ element, from: element.dataset.shape as ShapeName, to: element.dataset.shape as ShapeName, change: 1, gather: 0, spin: 0, lean: 0, solid: 0 }));
  // An object can be taken and turned. It swings back when it is let go.
  let taken: { stage: (typeof stages)[number]; x: number; y: number } | null = null;
  let ratio = 1, frame = 0, light = false;
  const pointer = { x: -9999, y: -9999, turnX: 0, turnY: 0, wantX: 0, wantY: 0 };
  const resize = () => {
    ratio = Math.min(devicePixelRatio || 1, small ? 2 : 1.75);
    canvas.width = Math.round(innerWidth * ratio); canvas.height = Math.round(canvas.clientHeight * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    wake();
  };
  const theme = () => { light = document.documentElement.dataset.theme === 'light'; wake(); };
  const started = performance.now();
  let before = started;

  const draw = (now: number) => {
    frame = 0;
    const delta = Math.min(0.05, (now - before) / 1000); before = now;
    const time = still ? 0 : (now - started) / 1000;
    const height = canvas.clientHeight;
    pointer.turnX += (pointer.wantX - pointer.turnX) * Math.min(1, delta * 3);
    pointer.turnY += (pointer.wantY - pointer.turnY) * Math.min(1, delta * 3);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    let visible = false;
    for (const stage of stages) {
      const { element } = stage, rect = element.getBoundingClientRect();
      if (rect.bottom < -80 || rect.top > height + 80) { stage.gather = 0; continue; }
      visible = true;
      // How much of the stage is on screen decides how complete the object is.
      const shown = Math.min(1, Math.max(0, (Math.min(rect.bottom, height) - Math.max(rect.top, 0)) / Math.min(rect.height, height)));
      const wanted = Math.min(1, Math.max(0, (shown - 0.12) / 0.6));
      stage.gather = still ? 1 : stage.gather + (wanted - stage.gather) * Math.min(1, delta * (stage === stages[0] ? 1.5 : 2.6));
      if (taken?.stage !== stage) { const rest = Math.exp(-delta * 2.4); stage.spin *= rest; stage.lean *= rest; }
      const wish = element.dataset.shape as ShapeName;
      ask(wish);
      if (stage.change >= 1 && wish !== stage.to && grains.has(wish)) { stage.from = stage.to; stage.to = wish; stage.change = 0; }
      // A new wish during a change makes the current one finish sooner.
      if (stage.change < 1) stage.change = still ? 1 : Math.min(1, stage.change + delta / (wish === stage.to ? 0.62 : 0.3));
      if (!grains.has(stage.from) || !grains.has(stage.to)) { stage.gather = 0; continue; }
      const a = LOOKS[stage.from], b = LOOKS[stage.to], eased = stage.change * stage.change * (3 - 2 * stage.change);
      const between = (x: number, y: number) => x + (y - x) * eased, mixed = (x: number[], y: number[]) => x.map((v, i) => between(v, y[i]));
      const scale = (Math.min(rect.height, rect.width * 1.06) / between(a.height, b.height)) * ratio;
      const flat = between(a.flat, b.flat);
      const yaw = b.photo ? 0 : between(a.tilt[1], b.tilt[1]) + pointer.turnX * 0.22 + Math.sin(time * 0.35) * between(a.sway ?? 0.57 - a.flat * 0.5, b.sway ?? 0.57 - b.flat * 0.5) + stage.spin;
      const pitch = b.photo ? 0 : between(a.tilt[0], b.tilt[0]) + pointer.turnY * 0.12 + stage.lean;
      const [cy, sy, cx, sx] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
      const settled = !!b.solid && stage.change >= 1 && stage.gather > 0.95;
      stage.solid = still ? Number(settled) : Math.min(1, Math.max(0, stage.solid + delta * (settled ? 3 : -8)));
      gl.bindVertexArray(pair(stage.from, stage.to));
      for (const { program, u } of stage.solid > 0 ? [hide, paint] : [paint]) {
        gl.useProgram(program);
        gl.uniformMatrix3fv(u.turn, false, [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy]);
        gl.uniform2f(u.centre, (rect.left + rect.width / 2) * ratio, (rect.top + rect.height / 2) * ratio);
        gl.uniform2f(u.view, canvas.width, canvas.height);
        gl.uniform2f(u.pointer, pointer.x * ratio, pointer.y * ratio);
        gl.uniform1f(u.scale, scale);
        gl.uniform1f(u.size, Math.max(1.35 * ratio, scale * (small ? 0.021 : 0.0125)));
        gl.uniform1f(u.gather, stage.gather);
        gl.uniform1f(u.time, time);
        gl.uniform1f(u.flat_, flat);
        gl.uniform1f(u.morph, stage.change);
        gl.uniform1f(u.invert, light ? 1 : 0);
        gl.uniform3fv(u.bright, mixed(light ? a.ink?.[0] ?? INK[0] : a.bright, light ? b.ink?.[0] ?? INK[0] : b.bright));
        gl.uniform3fv(u.dim, mixed(light ? a.ink?.[1] ?? INK[1] : a.dim, light ? b.ink?.[1] ?? INK[1] : b.dim));
        gl.uniform1f(u.cover, stage.solid);
        gl.uniform1f(u.photo, b.photo ? 1 : 0);
        gl.colorMask(program === paint.program, program === paint.program, program === paint.program, program === paint.program);
        gl.drawArrays(gl.POINTS, 0, count);
      }
    }
    if (visible && !still) wake();
  };
  function wake() { if (!frame && !document.hidden) frame = requestAnimationFrame(draw); }

  const move = (event: PointerEvent) => {
    if (taken) {
      taken.stage.spin += (event.clientX - taken.x) * 0.009;
      taken.stage.lean = Math.max(-0.7, Math.min(0.7, taken.stage.lean + (event.clientY - taken.y) * 0.005));
      taken.x = event.clientX; taken.y = event.clientY;
      return;
    }
    if (event.pointerType === 'touch') return;
    pointer.x = event.clientX; pointer.y = event.clientY;
    pointer.wantX = (event.clientX / innerWidth) * 2 - 1; pointer.wantY = (event.clientY / innerHeight) * 2 - 1;
  };
  const stop = new AbortController(), on = { signal: stop.signal, passive: true };
  addEventListener('resize', resize, on);
  addEventListener('scroll', wake, on);
  if (!still) {
    addEventListener('pointermove', move, on);
    stages.forEach((stage) => stage.element.addEventListener('pointerdown', (event) => {
      if (event.button || LOOKS[stage.to].photo) return;
      taken = { stage, x: event.clientX, y: event.clientY };
      pointer.x = pointer.y = -9999;
      stage.element.classList.add('taken');
    }, on));
    const release = () => { taken?.stage.element.classList.remove('taken'); taken = null; };
    addEventListener('pointerup', release, on); addEventListener('pointercancel', release, on);
  }
  document.addEventListener('visibilitychange', () => { before = performance.now(); wake(); }, on);
  const watcher = new MutationObserver(theme);
  watcher.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  const changes = new MutationObserver(() => wake());
  stages.forEach(({ element }) => changes.observe(element, { attributeFilter: ['data-shape'] }));
  resize(); theme();
  // The other objects are made in the background, so neither scrolling nor the first change waits for them.
  if (!busy) makeNext();

  return () => { stop.abort(); watcher.disconnect(); changes.disconnect(); maker.terminate(); cancelAnimationFrame(frame); frame = -1; };
}
