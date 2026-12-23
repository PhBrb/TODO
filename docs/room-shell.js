// The room itself: stone floor, block walls, window, and the small garden around it.
import { ModelBuilder, ellipsoid, leaf, seededRandom } from "./room-geometry.js";
import { WALL_HEIGHT, WINDOW, windowCenter } from "./room-layout.js";
import { PALETTE as P } from "./room-models.js";

const WALL_DEPTH = 0.85;
const BASE_DEPTH = 1.5;
const ROWS = 6;
const TILE_COLORS = [0xffdfbd, 0xffe3c6, 0xfcd8b2, 0xffe8d0, 0xfad3ab];
const SIDE_LOW = 0xa9837f;

function shade(hex, k) {
  const c = [16, 8, 0].map((s) => Math.min(255, Math.round(((hex >> s) & 255) * k)));
  return (c[0] << 16) | (c[1] << 8) | c[2];
}

function stone(b, x, z, w, d, top, depth, rnd, tint = null) {
  const color = tint || TILE_COLORS[Math.floor(rnd() * TILE_COLORS.length)];
  b.box(w, depth, d, color, {
    at: [x + w / 2, top - depth - rnd() * 0.012, z + d / 2],
    r: 0.055, seg: 2, rough: 0.72, bottom: tint ? shade(tint, 0.72) : SIDE_LOW,
  });
}

// Splits [from, to] into blocks of about `step`, with joints aligned to `anchor`.
function joints(from, to, anchor, step) {
  const cuts = [from];
  const first = anchor + Math.ceil((from - anchor) / step) * step;
  for (let v = first; v < to; v += step) if (v - cuts[cuts.length - 1] > step * 0.35 && to - v > step * 0.35) cuts.push(v);
  cuts.push(to);
  return cuts;
}

function wall(b, size, { hole }) {
  // Built along +x with its inner face at z = 0; `hole` is [from, to] or null.
  const rnd = seededRandom(hole ? 7 : 11);
  const rowHeight = WALL_HEIGHT / ROWS;
  const step = WINDOW.width / 3;
  const cuts = hole
    ? [...joints(0, hole[0], hole[0], step), ...joints(hole[0], hole[1], hole[0], step).slice(1), ...joints(hole[1], size, hole[0], step).slice(1)]
    : joints(0, size, 0, step);
  const tones = cuts.map(() => 0.92 + rnd() * 0.14);
  for (let row = 0; row < ROWS; row++) {
    for (let i = 0; i < cuts.length - 1; i++) {
      const [x0, x1] = [cuts[i], cuts[i + 1]];
      const y = row * rowHeight;
      if (hole && x0 > hole[0] - 0.01 && x1 < hole[1] + 0.01 && y > WINDOW.bottom - 0.01 && y < WINDOW.top - 0.01) continue;
      const tone = tones[i] * (0.98 + rnd() * 0.04);
      b.box(x1 - x0, rowHeight, WALL_DEPTH, shade(0xa5b4f2, tone), {
        at: [(x0 + x1) / 2, y, -WALL_DEPTH / 2], r: 0.045, seg: 2, rough: 0.8,
      });
    }
  }
  // Pale capping stones.
  for (let i = 0; i < cuts.length - 1; i++) {
    b.box(cuts[i + 1] - cuts[i] - 0.01, 0.3, WALL_DEPTH + 0.04, shade(0xaccaff, 0.97 + rnd() * 0.05), {
      at: [(cuts[i] + cuts[i + 1]) / 2, WALL_HEIGHT, -WALL_DEPTH / 2], r: 0.06, seg: 2, rough: 0.7,
    });
  }
}

function windowFrame(b, center) {
  const w = WINDOW.width;
  const h = WINDOW.top - WINDOW.bottom;
  const mid = WINDOW.bottom;
  const wood = { grain: 1, rough: 0.6 };
  const light = 0xf0bf85;
  b.group({ at: [0, 0, center], rot: [0, Math.PI / 2, 0] }, () => {
    for (const s of [-1, 1]) b.box(0.32, h + 0.1, 0.5, light, { ...wood, at: [s * (w / 2 - 0.02), mid - 0.05, -0.1], r: 0.06, seg: 2 });
    b.box(w + 0.62, 0.34, 0.6, light, { ...wood, at: [0, mid + h - 0.12, -0.04], r: 0.07, seg: 2 });
    b.box(w + 0.62, 0.28, 0.78, light, { ...wood, at: [0, mid - 0.2, 0.06], r: 0.07, seg: 2 });
    b.box(0.17, h, 0.2, P.woodLight, { ...wood, at: [0, mid, -0.25] });
    b.box(w - 0.3, 0.16, 0.2, P.woodLight, { ...wood, at: [0, mid + h * 0.52, -0.25] });
  });
}

function bush(b, at, radius, seed) {
  const rnd = seededRandom(seed);
  b.group({ at }, () => {
    b.add(ellipsoid(radius * 0.8, radius * 0.6, radius * 0.8, 14), P.leafDark, { at: [0, radius * 0.4, 0] });
    for (let i = 0; i < 46; i++) {
      const yaw = i * 2.4;
      const up = 1 - (i / 46) * 1.1;
      const ring = Math.sqrt(Math.max(0, 1 - up * up));
      b.add(leaf(radius * 0.6, radius * 0.34, { bend: 0.7 }), [P.leaf, P.leafDark, 0x4b9a38][i % 3], {
        at: [Math.sin(yaw) * ring * radius * 0.65, radius * (0.4 + up * 0.42), Math.cos(yaw) * ring * radius * 0.65],
        rot: [-up * 1.2 + rnd() * 0.4, yaw, 0], rough: 0.6,
      });
    }
  });
}

function planter(b, at, scale) {
  b.group({ at, scale }, () => {
    b.box(0.9, 0.75, 0.9, P.white, { r: 0.14, seg: 3, bottom: 0xd9cdd0, rough: 0.5 });
    b.box(0.72, 0.04, 0.72, P.soil, { at: [0, 0.73, 0], r: 0.02 });
    const rnd = seededRandom(90);
    for (let i = 0; i < 14; i++) {
      const t = i / 13;
      b.add(leaf(1.15 - t * 0.3, 0.6, { bend: 0.35 + t * 0.6 }), [P.leaf, P.leafLight, P.leafDark][i % 3], {
        at: [0, 0.74 + (1 - t) * 0.2, 0], rot: [-1.2 + t * 0.75, i * 2.4 + rnd() * 0.3, 0], rough: 0.5,
      });
    }
  });
}

export function shellGeometry(size) {
  const b = new ModelBuilder();
  const rnd = seededRandom(size * 31);
  const center = windowCenter(size);

  for (let x = 0; x < size; x++) for (let z = 0; z < size; z++) {
    const edge = x === size - 1 || z === size - 1;
    stone(b, x, z, 1, 1, 0, edge ? BASE_DEPTH * 0.55 : 0.3, rnd);
    if (edge) stone(b, x, z, 1, 1, -BASE_DEPTH * 0.55, BASE_DEPTH * 0.45, rnd, 0xc79f8c);
  }

  b.group({ rot: [0, 0, 0] }, () => wall(b, size, { hole: null }));
  // The window wall runs along z; mirror it so that its inner face looks to +x.
  b.group({ rot: [0, Math.PI / 2, 0], scale: [-1, 1, 1] }, () => wall(b, size, { hole: [center - WINDOW.width / 2, center + WINDOW.width / 2] }));
  // Corner post joining both walls.
  b.box(WALL_DEPTH, WALL_HEIGHT, WALL_DEPTH, 0xa5b4f2, { at: [-WALL_DEPTH / 2, 0, -WALL_DEPTH / 2], r: 0.03 });
  b.box(WALL_DEPTH + 0.02, 0.3, WALL_DEPTH + 0.02, 0xaccaff, { at: [-WALL_DEPTH / 2, WALL_HEIGHT, -WALL_DEPTH / 2], r: 0.06, seg: 2 });
  // Skirting boards.
  b.box(size, 0.24, 0.1, P.woodLight, { grain: 1, rough: 0.6, at: [size / 2, 0, 0.04], r: 0.03 });
  b.box(0.1, 0.24, size, P.woodLight, { grain: 1, rough: 0.6, at: [0.04, 0, size / 2], r: 0.03 });
  windowFrame(b, center);

  // Foundation under the walls.
  for (let i = 0; i < size; i++) {
    stone(b, i, -WALL_DEPTH, 1, WALL_DEPTH, 0, BASE_DEPTH, rnd);
    stone(b, -WALL_DEPTH, i, WALL_DEPTH, 1, 0, BASE_DEPTH, rnd);
  }

  // Outer stone columns behind the right-hand wall, one with a plant on top.
  const far = size - 2.6;
  for (let y = 0; y < 5; y++) for (let i = 0; i < 2; i++) {
    stone(b, far + i * 1.3, -WALL_DEPTH - 1.25, 1.3, 1.25, 5.1 - y * 1.32, 1.32, rnd, TILE_COLORS[(y + i) % 5]);
  }
  stone(b, far - 1.2, -WALL_DEPTH - 1.1, 1.2, 1.1, 4.5, 6, rnd);
  planter(b, [far + 1.35, 5.1, -WALL_DEPTH - 0.65], 1.05);

  // Ledge to the right, lower entrance step in front, planting bed by the railing.
  for (let i = 0; i < 3; i++) stone(b, size, i, 0.9, 1, -0.42, BASE_DEPTH - 0.42, rnd);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    stone(b, 2 + i * 1.05, size + j * 1.05, 1.05, 1.05, -0.8, 0.5, rnd, j || i ? 0xf6eeec : 0xfff8f5);
  }
  stone(b, -WALL_DEPTH, size, 1.35, 1, -0.3, BASE_DEPTH - 0.3, rnd);
  stone(b, 0.5, size, 1.35, 1, -0.3, BASE_DEPTH - 0.3, rnd);
  bush(b, [1.25, -0.3, size + 0.5], 0.5, 3);
  b.group({ at: [-0.2, -0.3, size + 0.5] }, () => planter(b, [0, 0, 0], 0.85));
  const rail = { grain: 1, rough: 0.65, bottom: 0xd9a272 };
  for (const x of [0.25, 1.05, 1.85]) b.box(0.26, 0.95, 0.26, 0xefc093, { ...rail, at: [x, 0, size - 0.22] });
  b.box(2.05, 0.26, 0.36, 0xf3c79c, { ...rail, at: [1.05, 0.88, size - 0.22], r: 0.07, seg: 2 });
  return b.build();
}

export const SHELL_WALL_DEPTH = WALL_DEPTH;
