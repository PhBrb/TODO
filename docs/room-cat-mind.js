// What the cat does with its day. Every behaviour is a generator that is resumed
// once per frame; when one is over, the cat thinks of the next.
import * as THREE from "three";
import { SIGHTS } from "./room-cat-nav.js";
import { wrap } from "./room-cat-body.js";

const { clamp, smoothstep } = THREE.MathUtils;
const VIEWER = Math.PI / 4; // the camera looks at the room from this direction
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const between = (a, b) => a + Math.random() * (b - a);
// Grows and fades again: 0 at both ends of a movement that takes `total` seconds.
const envelope = (t, total, edge = 0.35) => clamp(Math.min(t, total - t) / edge, 0, 1);

// focus(id, target): where the moving part of an item is right now.
// touch(id, what): the cat does something to an item. sag(id): how far its seat gives way.
export function createCatMind({ body, effects, focus, viewer, touch, sag }) {
  let nav = null;
  let seat = null; // the furniture it is on, or null on the floor
  let current = null;
  let last = "";
  let restless = false; // has to get off its place
  let pets = 0;
  let petted = 0;
  let asleep = false;
  const news = [];

  const { extra, extraPaws, pos } = body;
  const towards = (p) => Math.atan2(p.x - pos.x, p.z - pos.z);
  const point = (x, y, z) => new THREE.Vector3(x, y, z);
  const floor = (x, z) => nav.floorAt(x, z);

  // ---- Getting around ------------------------------------------------------------

  // Walks around whatever is put in its way while it is walking.
  function* walkTo(goal, options) {
    if (seat) yield* climbDown(goal);
    if (seat) return false;
    for (let tries = 0; tries < 5; tries++) {
      const way = nav.path({ x: pos.x, z: pos.z }, goal);
      if (!way) return false;
      let map = nav;
      let blocked = false;
      const stop = () => {
        if (nav === map) return false;
        map = nav;
        blocked = !nav.open(way);
        return blocked;
      };
      yield* body.walk(way, { ...options, stop });
      if (!blocked) return true;
    }
    return false;
  }

  // Everything may be moved around while it is on its way, so it plans again whenever
  // the room has changed.
  function* climbUp({ id }) {
    for (let tries = 0; tries < 4; tries++) {
      const map = nav;
      const next = nav.seats.get(id);
      if (!next) return false;
      if (seat?.id === id) return true;
      if (next.via) {
        if (seat?.id !== next.via.id) {
          if (!(yield* climbUp(next.via))) return false;
          yield* body.hold(between(0.6, 1.4));
        }
        if (nav !== map) continue;
        yield* moveOver(next.step);
        if (nav !== map) continue;
        if (yield* hopTo(next, next.up)) return true;
        continue;
      }
      if (seat) {
        yield* climbDown(next);
        if (nav !== map) continue;
      }
      // The start that costs the least walking.
      const start = next.launches
        .filter((l) => l.up !== null)
        .map((l) => ({ l, cost: Math.hypot(l.x - pos.x, l.z - pos.z) + Math.abs(l.reach - 1.3) * 1.5 + l.effort + Math.random() * 0.6 }))
        .sort((a, b) => a.cost - b.cost)[0].l;
      if (!(yield* walkTo(start))) return false;
      if (nav !== map) continue;
      body.lookAt(point(start.land.x, next.y, start.land.z));
      yield* body.hold(between(0.2, 0.5));
      if (nav !== map) continue;
      if (!(yield* hopTo(next, start.up, start.land))) continue;
      yield* moveOver(next);
      return true;
    }
    return false;
  }

  // A few steps on the furniture it is on.
  function* moveOver({ x, z }) {
    if (Math.hypot(pos.x - x, pos.z - z) > 0.12) yield* body.walk([{ x, z }], { speed: 0.55 });
  }

  // Leaves its seat, unless the room has changed since the jump was planned.
  const takeOff = (map) => () => {
    if (nav !== map) return false;
    seat = null;
    return true;
  };

  // Jumps onto a seat, from the floor or from another one. at: where it lands there.
  // Returns whether it did.
  function* hopTo(next, arc, at = next) {
    const map = nav;
    const landed = () => {
      seat = next;
      touch(next.id, "land");
      if (nav === map) return;
      // Moved away while it was in the air?
      seat = nav.seats.get(next.id) || next;
      restless = Math.hypot(seat.x - next.x, seat.y - next.y, seat.z - next.z) > 0.05 || !nav.seats.has(next.id);
    };
    return yield* body.jump(point(at.x, next.y, at.z), () => next.y - sag(next.id), { arc, ready: takeOff(map), landed });
  }

  function* climbDown(goal) {
    while (seat && !restless) {
      const map = nav;
      if (seat.via) {
        yield* moveOver(seat);
        if (nav === map) yield* hopTo(seat.via, seat.down, seat.step);
        continue;
      }
      // Prefers the side it wants to go to.
      const exit = seat.launches
        .filter((l) => l.down !== null)
        .map((l) => ({ l, cost: Math.hypot(l.x - goal.x, l.z - goal.z) * 0.6 + l.reach + l.effort }))
        .sort((a, b) => a.cost - b.cost)[0].l;
      yield* moveOver(exit.land);
      if (nav !== map) continue;
      yield* body.jump(point(exit.x, floor(exit.x, exit.z), exit.z), floor, { arc: exit.down, ready: takeOff(map) });
    }
  }

  function* faceViewer(spread = 0.5) {
    const angle = VIEWER + between(-spread, spread);
    if (Math.abs(wrap(angle - body.heading)) > spread) {
      if (body.poseName !== "stand") body.setPose("stand");
      yield* body.turnTo(angle, 2.6);
    }
  }

  // Looks here and there for a while.
  function* lookAround(seconds) {
    for (let t = 0; t < seconds;) {
      const roll = Math.random();
      if (roll < 0.3) body.lookAt(viewer());
      else if (roll < 0.8) {
        const angle = body.heading + between(-1, 1);
        body.lookAt(point(pos.x + Math.sin(angle) * 3, pos.y + between(0.2, 1.8), pos.z + Math.cos(angle) * 3));
      } else body.lookAt(null);
      const wait = Math.min(between(0.9, 2.6), seconds - t + 0.1);
      yield* body.hold(wait);
      t += wait;
    }
    body.lookAt(null);
  }

  // ---- Small acts, done wherever it is ---------------------------------------------

  function* sit(seconds) {
    body.setPose("sit", { tailWave: 0.35 });
    yield* lookAround(seconds);
  }

  function* loaf(seconds) {
    body.setPose("loaf", { tailWave: 0.12 });
    yield* lookAround(seconds * 0.6);
    // Dozes off a little.
    body.setPose("loaf", { eyes: 0.3, headPitch: 0.12 });
    yield* body.hold(seconds * 0.4);
  }

  function* yawn() {
    for (let t = 0; t < 1.6;) {
      t += yield;
      const wide = Math.sin(Math.PI * clamp(t / 1.6, 0, 1)) ** 0.7 || 0;
      extra.mouth += wide;
      extra.headPitch -= wide * 0.38;
      extra.eyes -= wide * 1.2;
      extra.earBack += wide * 0.7;
    }
  }

  function* stretchOut() {
    body.lookAt(null);
    body.setPose("stand");
    yield* body.hold(0.3);
    body.setPose("stretch", { tailWave: 0.4 });
    yield* body.hold(0.5);
    yield* yawn();
    yield* body.hold(0.3);
    // Then the other way: a high back.
    body.setPose("stand", { arch: 0.75, lift: 0.05, headPitch: 0.35, headUp: -0.06, eyes: 0.1, tail: 0.9 });
    yield* body.hold(0.9);
    body.setPose("stand");
    yield* body.hold(0.4);
  }

  function* groom() {
    body.lookAt(null);
    body.setPose("sit");
    yield* body.hold(0.6);
    for (let round = 0; round < 2; round++) {
      body.setPose("lick");
      yield* body.hold(0.45);
      for (let t = 0, total = between(1.8, 2.8); t < total;) {
        t += yield;
        const lick = Math.sin(t * 9.5);
        const env = envelope(t, total);
        extra.headPitch += (0.07 + lick * 0.09) * env;
        extra.headUp += lick * 0.012 * env;
        extra.tongue += lick * 0.35;
        extraPaws.frontR = [0, -lick * 0.012, 0];
      }
      body.setPose("wipe");
      yield* body.hold(0.35);
      for (let t = 0, total = 2.1; t < total;) {
        t += yield;
        const env = envelope(t, total);
        const rub = Math.sin(t * 6.2);
        extraPaws.frontR = [rub * 0.035 * env, (rub * 0.13 + 0.04) * env, 0.02 * env];
        extra.headRoll += rub * 0.09 * env;
        extra.headPitch += Math.cos(t * 6.2) * 0.07 * env;
      }
    }
    body.setPose("sit", { tailWave: 0.3 });
    yield* body.hold(0.8);
  }

  function* scratch() {
    body.lookAt(null);
    body.setPose("sit");
    yield* body.hold(0.5);
    body.setPose("scratch");
    yield* body.hold(0.4);
    for (let t = 0, total = 1.7; t < total;) {
      t += yield;
      const env = envelope(t, total, 0.2);
      const kick = Math.sin(t * 34);
      extraPaws.backL = [kick * 0.02 * env, kick * 0.055 * env, kick * 0.03 * env];
      extra.headRoll += Math.sin(t * 34 + 1) * 0.035 * env;
    }
    body.setPose("sit");
    yield* body.hold(0.4);
    // Shakes its head.
    for (let t = 0; t < 0.6;) {
      t += yield;
      extra.headRoll += Math.sin(t * 30) * 0.22 * envelope(t, 0.6, 0.2);
      extra.earOut += 0.6 * envelope(t, 0.6, 0.1);
    }
    yield* body.hold(0.5);
  }

  // Paws on the keyboard, eyes on the screen.
  function* type() {
    const { x, y, z, r } = nav.center("laptop");
    const back = (r * Math.PI) / 2;
    const screen = point(x - Math.sin(back) * 0.6, y + 0.5, z - Math.cos(back) * 0.6);
    yield* body.turnTo(towards(screen) + between(-0.2, 0.2));
    body.lookAt(screen);
    for (let bout = 0; bout < 3; bout++) {
      body.setPose("stand", { lift: -0.06, headUp: -0.06, tail: 0.8, tailWave: 0.6 });
      let down = 0;
      for (let t = 0, total = between(1.6, 2.6); t < total;) {
        t += yield;
        const env = envelope(t, total);
        const push = Math.sin(t * 8.5);
        extraPaws.frontL = [0, Math.max(0, push) * 0.1 * env, 0.05 * env];
        extraPaws.frontR = [0, Math.max(0, -push) * 0.1 * env, 0.05 * env];
        extra.roll += push * 0.03 * env;
        if (Math.sign(push) !== down) {
          down = Math.sign(push);
          touch("laptop", "key");
        }
      }
      // What did that do?
      body.setPose("stand", { headRoll: bout % 2 ? -0.3 : 0.3, earBack: -0.1, tailWave: 0.5 });
      yield* body.hold(between(0.7, 1.2));
    }
    body.lookAt(null);
  }

  // A paw against the glass.
  function* tapGlass(id, sight) {
    for (let i = 0; i < 3; i++) {
      let done = false;
      for (let t = 0; t < 0.6;) {
        t += yield;
        focus(id, sight);
        const reach = Math.sin(Math.PI * clamp(t / 0.6, 0, 1));
        extraPaws.frontR = [0.02 * reach, 0.3 * reach, 0.22 * reach];
        extra.headAhead += 0.04 * reach;
        if (!done && t > 0.3) {
          done = true;
          touch(id, "tap");
        }
      }
      yield* body.hold(between(0.15, 0.5));
    }
  }

  function* knead() {
    body.lookAt(null);
    body.setPose("stand", { lift: -0.05, headPitch: 0.45, headUp: -0.08, eyes: 0.25, tail: 0.9, tailWave: 0.4 });
    yield* body.hold(0.4);
    for (let t = 0, total = between(3, 5); t < total;) {
      t += yield;
      const env = envelope(t, total);
      const push = Math.sin(t * 5.2);
      extraPaws.frontL = [0, Math.max(0, push) * 0.075 * env, 0.04 * env];
      extraPaws.frontR = [0, Math.max(0, -push) * 0.075 * env, 0.04 * env];
      extra.roll += push * 0.05 * env;
      extra.slide += push * 0.014 * env;
      extra.headRoll -= push * 0.05 * env;
    }
  }

  function* sleep(seconds) {
    // Once around itself, as cats do.
    const from = body.heading;
    body.setPose("stand", { lift: -0.04, headPitch: 0.4, headUp: -0.08 });
    for (let i = 1; i <= 3; i++) yield* body.turnTo(from + (i * Math.PI * 2) / 3, 3);
    yield* body.turnTo(VIEWER - 0.75 + between(-0.3, 0.3), 2.4);
    body.setPose("loaf", { eyes: 0.35 });
    yield* body.hold(1.2);
    body.setPose("curl");
    asleep = true;
    yield* body.hold(1.2);
    for (let t = 0, puff = 0.6; t < seconds;) {
      const dt = yield;
      t += dt;
      puff -= dt;
      if (puff < 0) {
        puff = 1.9;
        effects.snore();
      }
    }
    yield* wakeUp();
  }

  function* wakeUp() {
    asleep = false;
    body.setPose("curl", { eyes: 0.45, headUp: -0.18 });
    yield* body.hold(0.9);
    body.setPose("loaf", { eyes: 0.6 });
    yield* body.hold(0.7);
    yield* stretchOut();
  }

  function* rollOver() {
    body.lookAt(null);
    body.setPose("lie", { eyes: 0.6 });
    yield* body.hold(0.7);
    body.setPose("belly", { happy: 1 });
    yield* body.hold(0.6);
    for (let t = 0, total = between(3.5, 5.5); t < total;) {
      t += yield;
      const env = envelope(t, total);
      const sway = Math.sin(t * 2.9);
      extra.roll += sway * 0.28 * env;
      extra.headRoll += sway * 0.12 * env;
      extra.bend += sway * 0.25 * env;
      FEET_IN_AIR.forEach((name, i) => { extraPaws[name] = [sway * 0.05 * env, Math.sin(t * 5.8 + i * 1.7) * 0.04 * env, 0]; });
    }
    body.setPose("lie");
    yield* body.hold(0.7);
    body.setPose("stand");
    yield* body.hold(0.4);
  }
  const FEET_IN_AIR = ["frontL", "frontR", "backL", "backR"];

  function* sniff(target) {
    if (target) body.lookAt(null);
    body.setPose("stand", { lift: -0.03, headPitch: 0.4, headUp: -0.13, headAhead: 0.07, tailWave: 0.4 });
    for (let t = 0, total = between(1.4, 2.4); t < total;) {
      t += yield;
      extra.headPitch += Math.sin(t * 13) * 0.025;
      extra.headYaw += Math.sin(t * 2.4) * 0.2;
    }
    body.setPose("stand");
    yield* body.hold(0.3);
  }

  function* meow() {
    for (let t = 0; t < 0.65;) {
      t += yield;
      const wide = Math.sin(Math.PI * clamp(t / 0.65, 0, 1));
      extra.mouth += wide * 0.65;
      extra.headPitch -= wide * 0.14;
    }
  }

  function* slowBlink() {
    for (let t = 0; t < 1.7;) {
      t += yield;
      extra.eyes -= smoothstep(t, 0, 0.5) * (1 - smoothstep(t, 1.1, 1.7)) * 1.1;
    }
  }

  // ---- What to do next -----------------------------------------------------------

  // Not too close, so that there is something to see.
  function strollGoal() {
    const goals = nav.stage.filter((c) => Math.hypot(c.x - pos.x, c.z - pos.z) > 2);
    return pick(goals.length ? goals : nav.stage);
  }

  // A place on one of the rugs, or null.
  function rugSpot() {
    const spots = nav.stage.filter((c) => nav.floorAt(c.x, c.z) > 0);
    return spots.length ? pick(spots) : null;
  }

  const seen = (places) => {
    const open = places.filter((p) => nav.visible(p));
    return open.length ? open : places;
  };

  const softSeats = () => [...nav.seats.values()].filter((s) => s.soft && s.shown);

  const PLANS = {
    stroll: {
      weight: () => 1.2,
      * run() {
        yield* walkTo(strollGoal());
        if (Math.random() < 0.6) yield* sniff();
        if (Math.random() < 0.6) yield* walkTo(strollGoal());
        yield* faceViewer(0.9);
        yield* sit(between(2, 5));
      },
    },
    groom: {
      weight: () => 1.1,
      * run() {
        yield* faceViewer(0.45);
        yield* groom();
        yield* sit(between(1, 3));
      },
    },
    scratch: {
      weight: () => 0.4,
      * run() {
        yield* faceViewer(0.45);
        yield* scratch();
        yield* sit(between(1, 3));
      },
    },
    climb: {
      weight: () => (nav.seats.size ? 1.6 : 0),
      * run() {
        const next = pick([...nav.seats.values()].filter((s) => s.shown && s !== seat));
        if (!next || !(yield* climbUp(next)) || restless) return;
        if (seat.id === "laptop") yield* type();
        yield* faceViewer(0.6);
        yield* sit(between(2, 4));
        if (Math.random() < 0.5) yield* groom();
        else yield* loaf(between(6, 12));
      },
    },
    nap: {
      weight: () => (new Date().getHours() >= 22 || new Date().getHours() < 6 ? 2.6 : 0.9),
      * run() {
        const beds = softSeats();
        if (beds.length) {
          if (!(yield* climbUp(pick(beds))) || restless) return;
          yield* knead();
        } else {
          yield* walkTo(rugSpot() || strollGoal());
        }
        yield* sleep(between(22, 40));
      },
    },
    watch: {
      weight: () => (Object.keys(SIGHTS).some(nav.has) ? 1.7 : 0),
      * run() {
        const id = pick(Object.keys(SIGHTS).filter(nav.has));
        const places = nav.placesNear(id, SIGHTS[id]);
        const chairs = nav.seatsNear(id, SIGHTS[id]);
        if (!places.length && !chairs.length) return;
        const tap = id === "aquarium" && Math.random() < 0.7;
        const { x, z } = nav.center(id);
        const near = (p) => Math.hypot(p.x - x, p.z - z);
        const cozy = chairs.length && (!places.length || Math.random() < 0.6);
        const goal = cozy ? pick(chairs) : tap ? seen(places).sort((a, b) => near(a) - near(b))[0] : pick(seen(places));
        if (!(yield* cozy ? climbUp(goal) : walkTo(goal)) || restless) return;
        const sight = point(0, 0, 0);
        focus(id, sight);
        yield* body.turnTo(towards(sight));
        const hunting = id === "toytrain" || id === "hamster" || id === "aquarium";
        const stalk = hunting && !tap && Math.random() < 0.45;
        body.setPose(stalk ? "crouch" : tap || Math.random() < 0.6 ? "sit" : "loaf", { tailWave: hunting ? 0.9 : 0.3 });
        body.lookAt(sight);
        if (tap && !cozy) {
          yield* body.hold(1);
          yield* tapGlass(id, sight);
        }
        for (let t = 0, total = between(7, 12); t < total;) {
          const dt = yield;
          t += dt;
          focus(id, sight);
          touch(id, "watch");
          if (stalk) extra.twist += Math.sin(t * 19) * 0.07 * clamp(Math.sin(t * 1.3) * 2 - 1, 0, 1);
          if (!stalk && Math.abs(wrap(towards(sight) - body.heading)) > 1.2) break;
        }
        body.lookAt(null);
      },
    },
    stretch: {
      weight: () => 0.6,
      * run() {
        yield* faceViewer(0.9);
        yield* stretchOut();
        yield* sit(between(1.5, 3));
      },
    },
    roll: {
      weight: () => (seat ? 0 : 0.8),
      * run() {
        yield* walkTo(rugSpot() || strollGoal());
        yield* faceViewer(0.35);
        yield* rollOver();
        yield* sit(between(1.5, 3));
      },
    },
    chaseTail: {
      weight: () => (seat ? 0 : 0.4),
      * run() {
        // Around a small circle, nose after the tail.
        const reach = 0.42;
        const start = nav.stage.filter((c) => [0, 1, 2, 3, 4, 5].every((k) => nav.isFree(c.x + Math.cos(k * 1.05) * 0.6, c.z + Math.sin(k * 1.05) * 0.6)));
        if (!start.length) return;
        const at = start.sort((a, b) => Math.hypot(a.x - pos.x, a.z - pos.z) - Math.hypot(b.x - pos.x, b.z - pos.z))[0];
        yield* walkTo(at);
        body.setPose("stand");
        yield* body.hold(0.3);
        const a0 = body.heading - Math.PI / 2;
        const center = { x: pos.x - Math.sin(a0) * reach, z: pos.z - Math.cos(a0) * reach };
        const round = [];
        for (let i = 1; i <= 34; i++) {
          const a = a0 + i * 0.5;
          round.push({ x: center.x + Math.sin(a) * reach, z: center.z + Math.cos(a) * reach });
        }
        yield* body.walk(round, { speed: 1.35, look: false, tail: { tailSide: 2.4, tail: 0.5, headYaw: 1.0, bend: 0.8 } });
        yield* faceViewer(0.5);
        body.setPose("sit");
        // A bit dizzy.
        for (let t = 0; t < 2;) {
          t += yield;
          extra.headRoll += Math.sin(t * 5) * 0.16 * (1 - t / 2);
          extra.roll += Math.sin(t * 5 + 0.8) * 0.05 * (1 - t / 2);
        }
        yield* sit(between(1, 2.5));
      },
    },
    pounce: {
      weight: () => (seat ? 0 : 0.7),
      * run() {
        // Something only cats can see.
        const goal = nav.stage.filter((c) => {
          const d = Math.hypot(c.x - pos.x, c.z - pos.z);
          return d > 1.1 && d < 1.6 && nav.path(pos, c)?.length === 1 && nav.leap(pos, point(c.x, floor(c.x, c.z), c.z)) !== null;
        });
        if (!goal.length) return;
        const { x, z } = pick(goal);
        const prey = point(x, floor(x, z), z);
        body.lookAt(prey);
        yield* body.turnTo(towards(prey));
        body.setPose("crouch", { tailWave: 1 });
        for (let t = 0; t < 1.6;) {
          t += yield;
          extra.twist += Math.sin(t * 17) * 0.08 * envelope(t, 1.6);
        }
        yield* body.jump(prey, floor, { hurry: true, arc: nav.leap(pos, prey) });
        body.lookAt(null);
        body.setPose("stand", { headPitch: 0.5, headUp: -0.12 });
        for (let t = 0; t < 1.5;) {
          t += yield;
          extraPaws.frontR = [0.02, Math.max(0, Math.sin(t * 9)) * 0.1, 0.06];
        }
        yield* sit(between(2, 4));
      },
    },
    greet: {
      weight: () => 0.9,
      * run() {
        // Comes to the front and says hello.
        const front = nav.stage.filter((c) => c.x + c.z > Math.max(...nav.stage.map((k) => k.x + k.z)) * 0.72);
        yield* walkTo(pick(front));
        yield* faceViewer(0.2);
        body.setPose("sit", { tailWave: 0.5 });
        body.lookAt(viewer());
        yield* body.hold(1);
        yield* meow();
        yield* body.hold(0.8);
        yield* slowBlink();
        yield* body.hold(0.5);
        body.setPose("sit", { headRoll: 0.3, tailWave: 0.5 });
        yield* body.hold(1.6);
        body.setPose("sit", { tailWave: 0.4 });
        yield* sit(between(1.5, 3));
      },
    },
  };

  // Someone strokes it.
  function* enjoy() {
    if (asleep) {
      // Smiles without waking up.
      body.setPose("curl", { happy: 1, headUp: -0.23 });
      effects.hearts(3);
      yield* body.hold(2.4);
      body.setPose("curl");
      for (let t = 0, puff = 1; t < 14;) {
        const dt = yield;
        t += dt;
        puff -= dt;
        if (puff < 0) {
          puff = 1.9;
          effects.snore();
        }
      }
      yield* wakeUp();
      return;
    }
    const lying = body.poseName === "loaf" || body.poseName === "lie";
    if (!lying) {
      if (body.poseName !== "sit") body.setPose("stand");
      yield* faceViewer(0.7);
      body.setPose("sit", { tailWave: 0.6 });
    }
    const pose = lying ? "loaf" : "sit";
    body.lookAt(viewer());
    yield* body.hold(0.35);
    effects.hearts(4);
    body.setPose(pose, { happy: 1, headRoll: 0.28, tailWave: 0.7 });
    for (let t = 0; t < 2.6;) {
      t += yield;
      const env = envelope(t, 2.6);
      extra.headRoll += Math.sin(t * 3.4) * 0.12 * env;
      extra.headPitch += Math.cos(t * 3.4) * 0.05 * env;
      extra.slide += Math.sin(t * 3.4) * 0.012 * env;
      extra.puff += Math.sin(t * 40) * 0.004;
    }
    body.setPose(pose, { tailWave: 0.5 });
    yield* meow();
    if (petted > 2 && !seat && Math.random() < 0.6) {
      petted = 0;
      yield* faceViewer(0.35);
      effects.hearts(3);
      yield* rollOver();
    }
    yield* lookAround(1.5);
  }

  function* inspect(id) {
    const places = nav.placesNear(id, { near: 0.6, far: 2.4 }, false);
    if (!places.length) return;
    const t = nav.center(id);
    const best = seen(places);
    best.sort((a, b) => Math.hypot(a.x - t.x, a.z - t.z) - Math.hypot(b.x - t.x, b.z - t.z));
    if (!(yield* walkTo(best[0]))) return;
    const thing = point(t.x, t.y + 0.4, t.z);
    body.lookAt(thing);
    yield* body.turnTo(towards(thing));
    yield* sniff(thing);
    yield* faceViewer(0.8);
    body.setPose("sit", { happy: 1, tailWave: 0.6 });
    effects.hearts(2);
    yield* body.hold(1.4);
    yield* sit(2);
  }

  function* getAway() {
    restless = false;
    seat = null;
    const spot = (c) => point(c.x, floor(c.x, c.z), c.z);
    const free = nav.nearest(pos.x, pos.z, (c) => {
      const d = Math.hypot(c.x - pos.x, c.z - pos.z);
      return d > 0.3 && d < 2 && nav.fits(spot(c), towards(c)) && nav.leap(pos, spot(c)) !== null;
    });
    const cell = free || nav.nearest(pos.x, pos.z);
    if (cell) yield* body.jump(point(cell.x, floor(cell.x, cell.z), cell.z), floor, { hurry: true, arc: free ? nav.leap(pos, spot(free)) : 0 });
    yield* sit(2);
  }

  function think() {
    if (restless) return getAway();
    if (news.length) {
      const id = news.shift();
      if (nav.has(id)) return inspect(id);
    }
    const options = Object.entries(PLANS).filter(([name]) => name !== last).map(([name, plan]) => [name, plan.weight()]);
    let roll = Math.random() * options.reduce((sum, [, w]) => sum + w, 0);
    const [name] = options.find(([, w]) => (roll -= w) < 0) || options[0];
    last = name;
    return PLANS[name].run();
  }

  function start(behaviour) {
    current = behaviour;
    current.next();
  }

  return {
    get seat() { return seat; },
    get asleep() { return asleep; },
    get doing() { return last; },

    // The room was set up or rearranged.
    setNav(next) {
      nav = next;
      if (!seat) {
        if (!body.airborne) body.setGround(floor);
        if (!nav.isFree(pos.x, pos.z) || (!body.moving && !nav.fits(pos, body.heading))) restless = true;
        return;
      }
      const now = nav.seats.get(seat.id);
      if (!now) restless = true;
      else seat = now;
    },

    // First appearance: asleep somewhere cozy, about to wake up.
    settle({ awake = false } = {}) {
      restless = false;
      const beds = softSeats();
      seat = beds.find((s) => s.id === "bed") || beds[0] || null;
      const cell = seat || nav.nearest(nav.cells.length ? 5.5 : 0, 5) || { x: 1, z: 1 };
      const y = seat ? seat.y : floor(cell.x, cell.z);
      body.setPose("curl");
      asleep = true;
      body.place(cell.x, y, cell.z, VIEWER - 0.75, seat ? () => y : floor);
      if (awake) return;
      start((function* () {
        for (let i = 0; i < 2; i++) {
          yield* body.hold(1.6);
          effects.snore();
        }
        yield* body.hold(1.4);
        yield* wakeUp();
        yield* faceViewer(0.4);
        body.setPose("sit", { tailWave: 0.5 });
        body.lookAt(viewer());
        yield* body.hold(0.9);
        yield* meow();
        yield* sit(2);
      })());
    },

    // A newly bought cat hops in over the front step.
    arrive(size) {
      restless = false;
      seat = null;
      asleep = false;
      const inside = nav.nearest(3, size - 0.8) || pick(nav.cells);
      body.setPose("sit");
      body.place(3, -0.8, size + 0.9, Math.PI, () => -0.8);
      start((function* () {
        body.lookAt(point(3, 0.8, size - 3));
        yield* body.hold(1.4);
        yield* body.jump(point(inside.x, floor(inside.x, inside.z), inside.z), floor);
        yield* faceViewer(0.3);
        body.setPose("sit", { happy: 1, tailWave: 0.7 });
        effects.hearts(4);
        yield* body.hold(1.8);
        body.setPose("sit");
        yield* meow();
        yield* sit(2);
      })());
    },

    // Its seat was moved while it was about to walk or jump off.
    startOver() {
      body.halt();
      start(sit(2));
    },
    pet() { pets++; },
    notice(id) { news.push(id); },
    // For tests and pictures.
    perform(name) {
      last = name;
      start(PLANS[name].run());
    },

    update(dt) {
      if (pets && !body.airborne) {
        petted++;
        pets = 0;
        body.halt();
        start(enjoy());
      } else if (restless && !body.airborne) {
        body.halt();
        asleep = false;
        start(getAway());
      }
      // Whatever it does there, it leans on the keys.
      if (seat?.id === "laptop") touch("laptop", "lean");
      if (!current || current.next(dt).done) {
        asleep = false;
        body.lookAt(null);
        start(think());
      }
    },
  };
}
