import { AppUI } from "./app-state.js";

const SHRINK_MS = 250;
const TRAVEL_MS = 450;
const SETTLE_MS = 250;
const SMALL = 0.5; // size of a task while it travels
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let current = null; // the move that is playing

function listIsMoving() {
  return current !== null;
}

// Tasks that change their place between two orders, both lists of { id, score }.
// Everything else can stay where it is. A task whose own score changed is
// picked before one that it merely passed, and otherwise the one that goes down.
function movedIds(before, after) {
  const newIndex = new Map(after.map((entry, i) => [entry.id, i]));
  const common = before.filter((entry) => newIndex.has(entry.id));
  // Heaviest run of tasks that are in the same order in both lists.
  const runs = [];
  let best = null;
  for (const { id, score } of common) {
    const index = newIndex.get(id);
    let previous = null;
    for (const run of runs) {
      if (run.index < index && (!previous || run.weight >= previous.weight)) previous = run;
    }
    const unchanged = after[index].score === score;
    const run = { id, index, previous, weight: (previous ? previous.weight : 0) + (unchanged ? 100 : 99) };
    runs.push(run);
    if (!best || run.weight >= best.weight) best = run;
  }
  const staying = new Set();
  for (let run = best; run; run = run.previous) staying.add(run.id);
  return before.filter((entry) => !staying.has(entry.id)).map((entry) => entry.id);
}

function rowsById() {
  return new Map([...AppUI.els.listEl.querySelectorAll(":scope > li.task")].map((row) => [Number(row.dataset.id), row]));
}

// Plays the move on the list that still has the old order: the moved tasks
// shrink, leave their place and travel to the new one. Then `update` draws the
// new list, and the tasks glide apart. The list ignores taps until it is over.
// Returns false when there is nothing to see; the caller then updates at once.
function playListMove(moved, newIds, update) {
  if (document.hidden || reducedMotion.matches) return false;
  const { listEl } = AppUI.els;
  const view = listEl.closest(".sheet-content").getBoundingClientRect();
  const bottomEdge = Math.min(view.bottom, window.innerHeight);
  const rows = rowsById();
  const places = new Map([...rows].map(([id, row]) => [id, row.getBoundingClientRect()]));
  const inView = (id) => places.has(id) && places.get(id).bottom > view.top && places.get(id).top < bottomEdge;
  if (!moved.some(inView)) return false;

  const move = { flyers: [], animations: [] };
  current = move;
  listEl.classList.add("updating");
  const gap = parseFloat(getComputedStyle(listEl).rowGap) || 0;
  const animate = (node, frames, options) => {
    const animation = node.animate(frames, { fill: "both", ...options });
    move.animations.push(animation);
    return animation;
  };

  // Where a task arrives: below the task that comes before it in the new list,
  // or at the end when it leaves the list.
  const listTop = listEl.getBoundingClientRect().top;
  const targetY = (id) => {
    const index = newIds.indexOf(id);
    const others = index < 0 ? [...rows.keys()].reverse() : newIds.slice(0, index).reverse();
    const neighbour = others.find((other) => rows.has(other) && !moved.includes(other));
    if (neighbour === undefined) return listTop;
    const { top, bottom } = places.get(neighbour);
    const freed = moved.filter((other) => places.has(other) && places.get(other).top < top)
      .reduce((sum, other) => sum + places.get(other).height + gap, 0);
    return bottom - freed;
  };

  for (const id of moved) {
    const row = rows.get(id);
    if (!row) continue;
    const from = places.get(id);
    if (inView(id)) {
      const flyer = row.cloneNode(true);
      flyer.classList.add("flying");
      flyer.inert = true;
      Object.assign(flyer.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` });
      document.body.appendChild(flyer);
      move.flyers.push(flyer);
      const half = (from.height * SMALL) / 2;
      const y = Math.min(bottomEdge - half, Math.max(view.top + half, targetY(id) + half));
      const dy = y - (from.top + from.height / 2);
      animate(flyer, [{ transform: "scale(1)" }, { transform: `scale(${SMALL})` }], { duration: SHRINK_MS, easing: "ease-out" });
      animate(flyer, [
        { transform: `translateY(0) scale(${SMALL})` },
        { transform: `translateY(${dy}px) scale(${SMALL})` },
      ], { duration: TRAVEL_MS, delay: SHRINK_MS, easing: "ease-in-out", fill: "forwards" });
      if (!newIds.includes(id)) {
        animate(flyer, [{ opacity: 1 }, { opacity: 0 }], { duration: TRAVEL_MS / 2, delay: SHRINK_MS + TRAVEL_MS / 2 });
      }
    }
    row.style.visibility = "hidden";
    row.style.overflow = "hidden";
    row.style.boxSizing = "border-box";
    animate(row, [
      { height: `${from.height}px`, marginBottom: "0px" },
      { height: "0px", paddingTop: "0px", paddingBottom: "0px", marginBottom: `${-gap}px` },
    ], { duration: TRAVEL_MS, delay: SHRINK_MS, easing: "ease-in-out" });
  }

  Promise.all(move.animations.map((animation) => animation.finished)).then(() => {
    if (current !== move) return;
    const tops = new Map([...rowsById()].map(([id, row]) => [id, row.getBoundingClientRect().top]));
    stopListMove();
    update();
    settle(tops, moved);
  }, () => {}); // cancelled
  return true;
}

// The new list opens up from the positions that the old one ended with.
function settle(tops, moved) {
  const { listEl } = AppUI.els;
  listEl.classList.add("updating");
  const onTop = { transformOrigin: "top", zIndex: 3 };
  const opening = [...rowsById()].map(([id, row]) => {
    const from = tops.get(id);
    const dy = from === undefined ? 0 : from - row.getBoundingClientRect().top;
    const frames = moved.includes(id) ? [{ transform: `scale(${SMALL})`, ...onTop }, { transform: "scale(1)", ...onTop }]
      : from === undefined ? [{ opacity: 0 }, {}]
        : [{ transform: `translateY(${dy}px)` }, { transform: "translateY(0)" }];
    return row.animate(frames, { duration: SETTLE_MS, easing: "ease-out" });
  });
  Promise.allSettled(opening.map((animation) => animation.finished)).then(() => {
    if (!current) listEl.classList.remove("updating");
  });
}

function stopListMove() {
  if (!current) return;
  const { flyers, animations } = current;
  current = null;
  for (const animation of animations) animation.cancel();
  for (const flyer of flyers) flyer.remove();
  AppUI.els.listEl.classList.remove("updating");
}

export { listIsMoving, movedIds, playListMove, stopListMove };
