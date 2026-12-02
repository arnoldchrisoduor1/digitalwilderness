/**
 * Venom tendrils for ProductOrbit.
 *
 * While the blob travels from one bubble to another, a canvas draws tapered,
 * branching tendrils that arc out of the source, reach into the target, then
 * get pulled back in. The canvas lives inside the `#goo` filtered layer, so
 * tendrils melt into the main body and the drips.
 */

type Pt = { x: number; y: number };

interface Strand {
  pts: Pt[];
  cum: number[];
  total: number;
  baseW: number;
  delay: number;
  dur: number;
  rStart: number;
  rDur: number;
  lumpFreq: number;
  lumpPhase: number;
}

export interface TendrilOptions {
  /** Source and target centres, in canvas CSS pixels. */
  from: Pt;
  to: Pt;
  /** Container edge length in CSS pixels. */
  size: number;
  /** Target bubble diameter in CSS pixels (tendrils splay across it). */
  targetSize: number;
  color: string;
  /** Seconds. */
  duration?: number;
  mains?: number;
}

const STEP = 8;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 2);
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function finish(
  pts: Pt[],
  rng: () => number,
  baseW: number,
  delay: number,
  dur: number,
  rStart: number,
  rDur: number
): Strand {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(
      cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)
    );
  }
  return {
    pts,
    cum,
    total: cum[cum.length - 1],
    baseW,
    delay,
    dur,
    rStart,
    rDur,
    lumpFreq: 0.025 + rng() * 0.03,
    lumpPhase: rng() * Math.PI * 2,
  };
}

/** A main tendril: an arc from a to b with a meandering wobble. */
function mainStrand(
  rng: () => number,
  a: Pt,
  b: Pt,
  bow: number,
  wobble: number,
  baseW: number
): Strand {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const D = Math.hypot(dx, dy) || 1;
  const px = -dy / D;
  const py = dx / D;
  const n = Math.max(8, Math.ceil((D * 1.3) / STEP));
  const p1 = rng() * Math.PI * 2;
  const p2 = rng() * Math.PI * 2;
  const f1 = 2 + rng() * 2;
  const f2 = 5 + rng() * 3;

  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const env = Math.sin(Math.PI * t);
    const off =
      bow * env +
      wobble * env * (Math.sin(t * f1 * Math.PI + p1) * 0.7 + Math.sin(t * f2 * Math.PI + p2) * 0.3);
    pts.push({ x: a.x + dx * t + px * off, y: a.y + dy * t + py * off });
  }

  const delay = rng() * 0.1;
  return finish(pts, rng, baseW, delay, 0.4 + rng() * 0.1, 0.55 + rng() * 0.1, 0.34 + rng() * 0.05);
}

/** A branch: random walk leaving a parent at an angle. */
function branchStrand(
  rng: () => number,
  parent: Strand,
  depth: number
): Strand {
  const frac = 0.2 + rng() * 0.6;
  const k = Math.max(1, Math.min(parent.pts.length - 2, Math.floor(frac * (parent.pts.length - 1))));
  const tx = parent.pts[k + 1].x - parent.pts[k - 1].x;
  const ty = parent.pts[k + 1].y - parent.pts[k - 1].y;
  let angle = Math.atan2(ty, tx) + (rng() < 0.5 ? -1 : 1) * (0.45 + rng() * 0.6);
  const length = parent.total * (depth === 1 ? 0.22 + rng() * 0.25 : 0.12 + rng() * 0.12);
  const n = Math.max(3, Math.floor(length / STEP) + 1);

  const pts: Pt[] = [];
  let { x, y } = parent.pts[k];
  let drift = 0;
  for (let i = 0; i < n; i++) {
    pts.push({ x, y });
    drift += (rng() - 0.5) * 0.09;
    drift *= 0.85;
    angle += drift;
    x += Math.cos(angle) * STEP;
    y += Math.sin(angle) * STEP;
  }

  return finish(
    pts,
    rng,
    parent.baseW * (0.5 + rng() * 0.2),
    parent.delay + parent.dur * frac,
    0.18 + rng() * 0.08,
    Math.min(0.9, parent.rStart + 0.02 + rng() * 0.05),
    0.26 + rng() * 0.05
  );
}

function build(o: TendrilOptions, rng: () => number): Strand[] {
  const strands: Strand[] = [];
  const D = Math.hypot(o.to.x - o.from.x, o.to.y - o.from.y) || 1;
  const mains = o.mains ?? 6;
  const baseW = o.size * 0.011;

  for (let i = 0; i < mains; i++) {
    const sa = rng() * Math.PI * 2;
    const sr = Math.sqrt(rng()) * o.size * 0.04;
    const ta = rng() * Math.PI * 2;
    const tr = Math.sqrt(rng()) * o.targetSize * 0.32;
    const a = { x: o.from.x + Math.cos(sa) * sr, y: o.from.y + Math.sin(sa) * sr };
    const b = { x: o.to.x + Math.cos(ta) * tr, y: o.to.y + Math.sin(ta) * tr };
    // Fan the bows evenly either side of the straight line so strands stay
    // apart and the goo filter does not fuse them into one sheet.
    const spread = mains === 1 ? 0 : i / (mains - 1) - 0.5;
    const bow = D * (spread * 0.7 + (rng() - 0.5) * 0.06);
    const main = mainStrand(rng, a, b, bow, D * 0.025, baseW * (0.85 + rng() * 0.3));
    strands.push(main);

    const count = rng() < 0.5 ? 1 : 2;
    for (let c = 0; c < count; c++) {
      const child = branchStrand(rng, main, 1);
      strands.push(child);
      if (rng() < 0.35) strands.push(branchStrand(rng, child, 2));
    }
  }
  return strands;
}

function drawStrand(ctx: CanvasRenderingContext2D, s: Strand, p: number) {
  const e = easeOut(clamp01((p - s.delay) / s.dur));
  if (e <= 0) return;
  const r = easeInOut(clamp01((p - s.rStart) / s.rDur));

  const s1 = s.total * e;
  const s0 = Math.min(s.total * r, s1);
  const visible = s1 - s0;
  if (visible < STEP * 1.5) return;

  const tipLen = Math.max(24, Math.min(visible * 0.6, s.total * 0.4));
  const tailLen = tipLen * 0.8;

  const lx: number[] = [];
  const ly: number[] = [];
  const rx: number[] = [];
  const ry: number[] = [];

  const last = s.pts.length - 1;
  for (let i = 0; i <= last; i++) {
    const d = s.cum[i];
    if (d < s0 || d > s1) continue;

    const tip = Math.pow(clamp01((s1 - d) / tipLen), 0.6);
    // Root stays fat while attached; once pulled loose the tail tapers off
    const tail = Math.pow(clamp01((d - s0) / tailLen + (1 - clamp01(s0 / tailLen))), 0.6);
    const lump = 1 + 0.08 * Math.sin(d * s.lumpFreq + s.lumpPhase);
    const hw = (s.baseW * tip * tail * lump) / 2;

    const a = s.pts[Math.max(0, i - 1)];
    const b = s.pts[Math.min(last, i + 1)];
    let tx = b.x - a.x;
    let ty = b.y - a.y;
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;

    const nx = -ty;
    const ny = tx;
    lx.push(s.pts[i].x + nx * hw);
    ly.push(s.pts[i].y + ny * hw);
    rx.push(s.pts[i].x - nx * hw);
    ry.push(s.pts[i].y - ny * hw);
  }
  if (lx.length < 2) return;

  // Outline as one closed loop (left edge out, right edge back), drawn with
  // midpoint quadratic curves so the polyline corners disappear.
  const xs = lx.concat(rx.slice().reverse());
  const ys = ly.concat(ry.slice().reverse());
  const m = xs.length;

  ctx.beginPath();
  ctx.moveTo((xs[m - 1] + xs[0]) / 2, (ys[m - 1] + ys[0]) / 2);
  for (let i = 0; i < m; i++) {
    const j = (i + 1) % m;
    ctx.quadraticCurveTo(xs[i], ys[i], (xs[i] + xs[j]) / 2, (ys[i] + ys[j]) / 2);
  }
  ctx.closePath();
  ctx.fill();
}

/**
 * Plays the tendril animation on `canvas`. Resolves when finished (or when
 * cancelled). Call the returned `cancel` to stop early and clear the canvas.
 */
export function playTendrils(
  canvas: HTMLCanvasElement,
  o: TendrilOptions
): { done: Promise<void>; cancel: () => void } {
  const ctx = canvas.getContext("2d");
  const noop = { done: Promise.resolve(), cancel: () => {} };
  if (!ctx) return noop;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);

  const rng = mulberry32((Math.random() * 4294967296) >>> 0);
  const strands = build(o, rng);
  const duration = (o.duration ?? 2) * 1000;

  let raf = 0;
  let cancelled = false;
  let resolve!: () => void;
  const done = new Promise<void>((res) => (resolve = res));

  const clear = () => ctx.clearRect(0, 0, canvas.width, canvas.height);

  const t0 = performance.now();
  const frame = (now: number) => {
    if (cancelled) return;
    const p = clamp01((now - t0) / duration);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    clear();
    ctx.fillStyle = o.color;
    for (const s of strands) drawStrand(ctx, s, p);

    if (p < 1) {
      raf = requestAnimationFrame(frame);
    } else {
      clear();
      resolve();
    }
  };
  raf = requestAnimationFrame(frame);

  return {
    done,
    cancel: () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clear();
      resolve();
    },
  };
}
