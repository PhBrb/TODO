// Where the cat can go: free floor, furniture it can jump onto, and good places to
// watch something from. Pure arithmetic on the layout of the room (no three.js).
import { ITEMS, floorBox, rotateOffset, spotTransform } from "./room-layout.js";

const CELL = 0.25;
const GIRTH = 0.21; // distance the middle of the cat keeps from furniture
const WALL_GAP = 0.34;
const EDGE_GAP = 0.42;
const MAX_CLIMB = 2.45;
const MAX_LEAP = 1.55;
const MAX_CROSSING = 2.3; // from one piece of furniture to the next
const RUG_HEIGHT = { rug: 0.085, roundrug: 0.08, doormat: 0.1 };

// What it can sit on. y: height of the seat above the item, at: [x, z] on it,
// from: the open sides, soft: good for sleeping. Everything else about items with a
// surface comes from room-layout.js.
const SEATS = {
  bed: { y: 1.53, at: [0.1, 0.42], from: ["left", "right", "front"], soft: true },
  armchair: { y: 1.1, back: true, from: ["front"], soft: true },
  pouf: { y: 0.79, soft: true },
  beanbag: { y: 1.2, at: [0, 0], soft: true },
  cushions: { y: 1.13, at: [0, 0], soft: true },
  chair: { y: 1.36, back: true, at: [0.02, 0.06], from: ["front", "left", "right"], soft: true },
  laptop: { y: 0.085, at: [0, 0.12], from: ["front"] },
  table: {}, nightstand: {}, dresser: {}, desk: {}, fireplace: { from: ["front"] },
};

// Round things leave more space at their corners than their footprint says.
const ROUND = {
  beanbag: 1.08, pouf: 0.9, floorlamp: 0.5, coatrack: 0.55, fan: 0.48, plant: 0.62, lantern: 0.38, mushroomlamp: 0.42,
  toytrain: 1.12, cushions: 0.82, fern: 0.35, cactus: 0.25, teddy: 0.45, bunny: 0.6, chair: 0.8, boba: 0.35, flowervase: 0.25,
};

// Things worth watching, and from how far.
export const SIGHTS = {
  aquarium: { near: 0.9, far: 1.7, y: 0.6, allSides: true },
  hamster: { near: 1.1, far: 2, y: 0.5, allSides: true },
  toytrain: { near: 1.5, far: 2.2, y: 0.25 },
  retrotv: { near: 1.3, far: 2.8, y: 1.3 },
  fireplace: { near: 1.4, far: 2.7, y: 0.9 },
  arcade: { near: 1.4, far: 2.4, y: 1.9 },
};

// Roughly how high things are, for telling what they hide from the viewer.
const HEIGHT = {
  bookcase: 4.2, readingtent: 3.3, arcade: 3.3, fireplace: 2.8, armchair: 2.3, chair: 2.4, plant: 2.2, dresser: 2.5, retrotv: 2.1, desk: 2,
  bed: 1.5, coatrack: 3.2, floorlamp: 0, fan: 0, hamster: 0.6, toytrain: 0.2, slippers: 0.3,
};
const OTHER_HEIGHT = 1.2;
const TOPPED = 0.8; // added by the things that stand on it
const VIEW_SLOPE = 0.65; // of the camera, see room.js

// Whether (x, z) is closer than `gap` to the solid part of an item.
const touches = ({ id, box }, x, z, gap) => (ROUND[id]
  ? Math.hypot(x - (box[0] + box[2]) / 2, z - (box[1] + box[3]) / 2) < ROUND[id] + gap
  : inBox(box, x, z, gap));
const inBox = (box, x, z, gap) => x > box[0] - gap && x < box[2] + gap && z > box[1] - gap && z < box[3] + gap;

export function createNav(layout, size) {
  const spots = Object.entries(layout).filter(([id, s]) => s && ITEMS[id].kind !== "pet");
  const boxes = spots
    .filter(([id, s]) => !s.on && !s.wall && ITEMS[id].kind !== "rug")
    .map(([id, s]) => ({
      id,
      box: floorBox(id, s),
      height: (HEIGHT[id] ?? OTHER_HEIGHT) + (spots.some(([, other]) => other.on === id) ? TOPPED : 0),
    }));
  const rugs = spots.filter(([id]) => ITEMS[id].kind === "rug").map(([id, s]) => ({ id, x: s.x, z: s.z, box: floorBox(id, s) }));
  const n = Math.ceil(size / CELL) + 1;
  const free = new Uint8Array(n * n);
  const open = (x, z) =>
    x > WALL_GAP && z > WALL_GAP && x < size - EDGE_GAP && z < size - EDGE_GAP &&
    !boxes.some((solid) => touches(solid, x, z, GIRTH));
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) free[i + j * n] = open(i * CELL, j * CELL) ? 1 : 0;

  // Only the largest connected area counts, so the cat never gets locked in.
  const area = new Int32Array(n * n).fill(-1);
  const sizes = [];
  for (let start = 0; start < area.length; start++) {
    if (!free[start] || area[start] >= 0) continue;
    const queue = [start];
    area[start] = sizes.length;
    for (let k = 0; k < queue.length; k++) {
      for (const d of [1, -1, n, -n]) {
        const c = queue[k] + d;
        if (!free[c] || area[c] >= 0) continue;
        area[c] = sizes.length;
        queue.push(c);
      }
    }
    sizes.push(queue.length);
  }
  const main = sizes.indexOf(Math.max(...sizes));
  const cells = [];
  for (let c = 0; c < area.length; c++) if (area[c] === main) cells.push({ x: (c % n) * CELL, z: Math.floor(c / n) * CELL });

  const cellAt = (x, z) => Math.round(x / CELL) + Math.round(z / CELL) * n;
  const isFree = (x, z) => area[cellAt(x, z)] === main && main >= 0;

  function nearest(x, z, accept = () => true) {
    let best = null;
    let distance = Infinity;
    for (const cell of cells) {
      const d = Math.hypot(cell.x - x, cell.z - z);
      if (d < distance && accept(cell)) {
        best = cell;
        distance = d;
      }
    }
    return best;
  }

  function clear(a, b, gap = GIRTH - 0.03, except = []) {
    const steps = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.08);
    for (let i = 0; i <= steps; i++) {
      const x = a.x + ((b.x - a.x) * i) / Math.max(1, steps);
      const z = a.z + ((b.z - a.z) * i) / Math.max(1, steps);
      if (boxes.some((solid) => !except.includes(solid.id) && touches(solid, x, z, gap))) return false;
    }
    return true;
  }

  // Shortest way over the floor as a few corner points, or null.
  function path(from, to) {
    const start = isFree(from.x, from.z) ? from : nearest(from.x, from.z);
    const goal = isFree(to.x, to.z) ? to : nearest(to.x, to.z);
    if (!start || !goal) return null;
    const first = cellAt(start.x, start.z);
    const last = cellAt(goal.x, goal.z);
    const gx = last % n;
    const gz = Math.floor(last / n);
    const guess = (c) => Math.hypot((c % n) - gx, Math.floor(c / n) - gz);
    const cost = new Float32Array(n * n).fill(Infinity);
    const came = new Int32Array(n * n).fill(-1);
    const todo = new Set([first]);
    cost[first] = 0;
    while (todo.size) {
      let c = -1;
      let best = Infinity;
      for (const k of todo) {
        const f = cost[k] + guess(k);
        if (f < best) [best, c] = [f, k];
      }
      if (c === last) break;
      todo.delete(c);
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const next = c + dx + dz * n;
        if (area[next] !== main || (dx && dz && (area[c + dx] !== main || area[c + dz * n] !== main))) continue;
        const g = cost[c] + Math.hypot(dx, dz);
        if (g >= cost[next]) continue;
        cost[next] = g;
        came[next] = c;
        todo.add(next);
      }
    }
    if (last !== first && came[last] < 0) return null;
    const line = [goal];
    for (let c = came[last]; c >= 0 && c !== first; c = came[c]) line.push({ x: (c % n) * CELL, z: Math.floor(c / n) * CELL });
    line.push(start);
    line.reverse();
    // Straight lines wherever nothing is in the way.
    const corners = [];
    let at = 0;
    while (at < line.length - 1) {
      let to2 = line.length - 1;
      while (to2 > at + 1 && !clear(line[at], line[to2])) to2--;
      corners.push(line[to2]);
      at = to2;
    }
    return start === from ? corners : [start, ...corners];
  }

  // ---- Furniture ---------------------------------------------------------------

  function seatOn(id) {
    const seat = SEATS[id];
    const spot = layout[id];
    if (!seat || !spot) return null;
    const { surface } = ITEMS[id];
    const place = spotTransform(spot, layout);
    const half = surface ? [surface.size[0] / 2, surface.size[1] / 2] : [0, 0];
    const middle = surface?.center || [0, 0];
    const guests = spots.filter(([, s]) => s.on === id);
    const fits = (x, z) => guests.every(([other, s]) => !inBox(floorBox(other, s), x, z, 0.3));
    let at = seat.at && fits(...seat.at) ? seat.at : null;
    if (!at && surface) {
      let best = Infinity;
      for (let x = -half[0] + 0.3; x <= half[0] - 0.3 + 1e-6; x += 0.1) {
        for (let z = -half[1] + 0.3; z <= half[1] - 0.3 + 1e-6; z += 0.1) {
          const p = [middle[0] + x, middle[1] + z];
          const d = Math.hypot(x, z);
          if (d < best && fits(...p)) [at, best] = [p, d];
        }
      }
      // Too narrow for a border on both sides: the middle has to do.
      if (!at && fits(...middle) && Math.min(...half) <= 0.45) at = middle;
    }
    if (!at) return null;
    const [ox, oz] = rotateOffset(at[0], at[1], place.r);
    const y = place.y + (seat.y ?? surface.y);
    return { id, base: spot.on || id, x: place.x + ox, y, z: place.z + oz, r: place.r, soft: Boolean(seat.soft), local: at, half, middle, place };
  }

  // Floor cells from which it can jump up, with the point where it lands.
  // `room` keeps its nose and its bottom out of the furniture.
  function launches(seat, room = 0.52) {
    if (seat.y > MAX_CLIMB) return [];
    const { from } = SEATS[seat.id];
    const host = ITEMS[seat.base];
    const base = spotTransform(layout[seat.base], layout);
    const found = [];
    const solid = boxes.find(({ id }) => id === seat.base);
    for (const cell of cells) {
      if (touches(solid, cell.x, cell.z, room)) continue;
      const reach = Math.hypot(cell.x - seat.x, cell.z - seat.z);
      if (reach < 0.85 || reach > 3.1) continue;
      if (from) {
        const [lx, lz] = rotateOffset(cell.x - base.x, cell.z - base.z, -base.r);
        const side = lz > host.size[1] / 2 ? "front" : lz < -host.size[1] / 2 ? "back" : lx < 0 ? "left" : "right";
        if (!from.includes(side)) continue;
      }
      let land = { x: seat.x, z: seat.z };
      if (reach > MAX_LEAP) {
        // Lands near the edge and walks the rest, if the surface is big enough.
        const t = MAX_LEAP / reach;
        land = { x: cell.x + (seat.x - cell.x) * t, z: cell.z + (seat.z - cell.z) * t };
        const [lx, lz] = rotateOffset(land.x - seat.place.x, land.z - seat.place.z, -seat.place.r);
        if (Math.abs(lx - seat.middle[0]) > seat.half[0] - 0.15 || Math.abs(lz - seat.middle[1]) > seat.half[1] - 0.15) continue;
      }
      if (!clear(cell, land, 0.12, [seat.base])) continue;
      found.push({ x: cell.x, z: cell.z, land, reach });
    }
    return found.length || room < 0.3 ? found : launches(seat, 0.26);
  }

  // via: the seat from which it gets on and off, if that can't be done from the floor.
  const seats = new Map();
  const remote = [];
  for (const id of Object.keys(SEATS)) {
    const seat = seatOn(id);
    if (!seat) continue;
    seat.launches = launches(seat);
    if (seat.launches.length) seats.set(id, seat);
    else remote.push(seat);
  }
  for (const seat of remote) {
    const steps = [...seats.values()].filter((s) => !s.via && Math.abs(seat.y - s.y) < 1.4 &&
      Math.hypot(s.x - seat.x, s.z - seat.z) < MAX_CROSSING && clear(s, seat, 0.1, [seat.base, s.base]));
    if (!steps.length) continue;
    [seat.via] = steps.sort((a, b) => Math.hypot(a.x - seat.x, a.z - seat.z) - Math.hypot(b.x - seat.x, b.z - seat.z));
    seats.set(seat.id, seat);
  }

  // Whether something of that height above the floor can be seen from the camera, which
  // looks along both walls equally.
  function visible({ x, z }, height = 0.35, own = []) {
    for (let d = 0.3; d < 6; d += 0.15) {
      const [px, pz] = [x + d * Math.SQRT1_2, z + d * Math.SQRT1_2];
      if (boxes.some(({ id, box, height: top }) => !own.includes(id) && top > height + d * VIEW_SLOPE && inBox(box, px, pz, 0.05))) return false;
    }
    return true;
  }
  const stage = cells.filter((cell) => visible(cell));

  // Seats where the cat would sit hidden, such as a chair with its back to the camera,
  // only serve as a step on the way to another seat.
  for (const seat of seats.values()) {
    const [fx, fz] = rotateOffset(0, 1, spotTransform(layout[seat.id], layout).r);
    seat.shown = !(SEATS[seat.id].back && fx + fz < -0.2) && visible(seat, seat.y + 0.5, [seat.id, seat.base]);
  }

  // Free places near an item: [{ x, z }], in front of it if it has a front.
  function placesNear(id, { near, far }, front = true) {
    const spot = layout[id];
    if (!spot || spot.wall) return [];
    const t = spotTransform(spot, layout);
    const own = [id, spot.on].filter(Boolean);
    const around = cells.filter((cell) => {
      const d = Math.hypot(cell.x - t.x, cell.z - t.z);
      return d >= near && d <= far && clear(cell, t, 0, own);
    });
    const before = around.filter((cell) => {
      const [lx, lz] = rotateOffset(cell.x - t.x, cell.z - t.z, -t.r);
      return lz > Math.abs(lx) * 0.45;
    });
    return front && (before.length || !SIGHTS[id]?.allSides) ? before : around;
  }

  return {
    cells,
    // The part of the floor that nothing hides.
    stage: stage.length ? stage : cells,
    visible,
    seats,
    path,
    nearest,
    isFree,
    placesNear,
    rugs,
    center: (id) => spotTransform(layout[id], layout),
    has: (id) => Boolean(layout[id]),
    // Height of the floor, with the rugs on it.
    floorAt(x, z) {
      let y = 0;
      for (const { id, box, x: cx, z: cz } of rugs) {
        const inside = ITEMS[id].round ? Math.hypot(x - cx, z - cz) < ITEMS[id].size[0] / 2 : inBox(box, x, z, 0);
        if (inside) y = Math.max(y, RUG_HEIGHT[id]);
      }
      return y;
    },
  };
}
