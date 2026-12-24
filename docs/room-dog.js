// The dog: how it looks, holds itself and moves, and what only dogs do.
import * as THREE from "three";
import { DOG_MODEL } from "./room-dog-model.js";
import { between, envelope, pick } from "./room-pet-mind.js";
import { PAWS, POSES } from "./room-pet-poses.js";

const { clamp } = THREE.MathUtils;
const RUN = 2.1; // speed, after the ball or just for fun
const MOUTH_REACH = 0.62; // from the middle of the dog to a ball it picks up

// What differs from the postures of a cat, mostly the shorter tail.
const DOG_POSES = {
  ...POSES,
  stand: { tail: 1.0, tailCurl: 0.7, tailWave: 0.5 },
  sit: { ...POSES.sit, tail: -0.02, tailCurl: 0.3, tailSide: 0 },
  loaf: { lift: -0.24, pitch: 0.12, arch: 0.05, headUp: -0.03, headAhead: 0.02, tail: -0.1, tailCurl: 0.1, tailSide: 0.5 },
  lie: { ...POSES.lie, tailSide: 0.5, earLift: 0.12 },
  curl: { ...POSES.curl, tailSide: -2.2 },
  belly: { ...POSES.belly, tail: 0.2, tailSide: 0.4, tailWave: 1 },
  // "Play with me!"
  bow: { ...POSES.stretch, eyes: 1, headPitch: -0.12, headUp: 0.08, tail: 1.3, tailCurl: 0.5, tailWave: 1.4, earLift: 0.1 },
  paw: { ...POSES.sit, tail: -0.02, tailCurl: 0.3, tailSide: 0, tailWave: 1, roll: 0.05 },
  // Nose on the floor.
  low: { lift: -0.06, pitch: -0.2, headPitch: 0.55, headUp: -0.2, headAhead: 0.1, tail: 1.1, tailCurl: 0.5, tailWave: 0.9 },
};
DOG_POSES.scratch = { ...DOG_POSES.sit, headRoll: 0.5, headPitch: 0.15, headYaw: 0.15, headSide: 0.05, roll: -0.12, eyes: 0 };

const DOG_PAWS = {
  ...PAWS,
  loaf: PAWS.lie,
  bow: PAWS.stretch,
  paw: { ...PAWS.sit, frontR: { x: -0.13, y: 0.42, z: 0.52, free: 0.6, flex: -0.5 } },
};

// What the dog does on its own account. pet: the tools that room-pet-mind.js gives it.
function manners(pet) {
  const { body, effects, extra, extraPaws, pos, focus, viewer, touch, towards, point, walkTo, climbUp, faceViewer, lookAround, sit, ball } = pet;

  function* bark(times = 2, onBark = () => {}) {
    for (let i = 0; i < times; i++) {
      onBark();
      for (let t = 0; t < 0.24;) {
        t += yield;
        const burst = Math.sin(Math.PI * clamp(t / 0.24, 0, 1));
        extra.mouth += burst;
        extra.headPitch -= burst * 0.24;
        extra.headUp += burst * 0.05;
        extra.lift += burst * 0.03;
        extra.pitch += burst * 0.06;
      }
      yield* body.hold(0.14);
    }
  }

  // Water, dust or sleep: everything goes, from the nose to the tail.
  function* shake() {
    body.lookAt(null);
    body.setPose("stand", { lift: -0.03, eyes: 0, tailWave: 0.4 });
    yield* body.hold(0.25);
    for (let t = 0, total = 1.15; t < total;) {
      t += yield;
      const wave = (delay) => Math.sin((t - delay) * 27) * envelope(t - delay, total - 0.15, 0.25);
      extra.headRoll += wave(0) * 0.42;
      extra.roll += wave(0.08) * 0.16;
      extra.twist += wave(0.12) * 0.1;
      extra.earLift += 0.35 * envelope(t, total, 0.2);
    }
    body.setPose("stand", { tailWave: 0.8 });
    yield* body.hold(0.4);
  }

  function* pant(seconds) {
    body.setPose("sit", { mouth: 0.5, tongue: 1, tailWave: 0.9 });
    yield* lookAround(seconds);
  }

  // What was that?
  function* tilt() {
    for (const side of pick([[1, -1], [-1, 1], [1]])) {
      body.setPose("sit", { headRoll: 0.42 * side, earLift: 0.15, tailWave: 0.5 });
      yield* body.hold(between(0.9, 1.4));
    }
    body.setPose("sit", { tailWave: 0.6 });
  }

  function* givePaw() {
    body.lookAt(viewer());
    body.setPose("sit", { tailWave: 0.9 });
    yield* body.hold(0.6);
    body.setPose("paw", { mouth: 0.4, tongue: 0.8 });
    for (let t = 0, total = 2.6; t < total;) {
      t += yield;
      extraPaws.frontR = [0, Math.sin(t * 8) * 0.045 * envelope(t - 0.4, total - 0.4), 0];
    }
    body.setPose("sit", { tailWave: 0.7 });
    yield* body.hold(0.5);
  }

  function* playBow() {
    body.setPose("bow");
    for (let t = 0, total = 1.5; t < total;) {
      t += yield;
      extra.slide += Math.sin(t * 9) * 0.02 * envelope(t, total);
    }
  }

  function* dig() {
    body.lookAt(null);
    body.setPose("low");
    yield* body.hold(0.35);
    for (let t = 0, total = between(1.6, 2.4); t < total;) {
      t += yield;
      const env = envelope(t, total);
      const beat = t * 15;
      extraPaws.frontL = [0, Math.max(0, Math.sin(beat)) * 0.08 * env, Math.cos(beat) * 0.08 * env];
      extraPaws.frontR = [0, Math.max(0, -Math.sin(beat)) * 0.08 * env, -Math.cos(beat) * 0.08 * env];
      extra.roll += Math.sin(beat) * 0.03 * env;
      extra.headYaw += Math.sin(t * 5) * 0.12 * env;
    }
    body.setPose("stand");
    yield* body.hold(0.3);
  }

  // Lies in its bed with the bone between its paws.
  function* chew() {
    const bone = point(0, 0, 0);
    focus("dogbed", bone);
    yield* body.turnTo(towards(bone), 3);
    body.setPose("lie", { headPitch: 0.35, tailWave: 0.7 });
    yield* body.hold(0.6);
    for (let bout = 0; bout < 3; bout++) {
      const side = bout % 2 ? -1 : 1;
      for (let t = 0, total = between(2.2, 3.6); t < total;) {
        t += yield;
        const env = envelope(t, total);
        extra.mouth += (0.3 + 0.3 * Math.sin(t * 13)) * env;
        extra.headRoll += side * (0.3 + 0.06 * Math.sin(t * 6.5)) * env;
        extra.headPitch += (0.12 + 0.05 * Math.sin(t * 13)) * env;
        touch("dogbed", "chew");
      }
      body.setPose("lie", { headUp: -0.08, headPitch: 0, tailWave: 0.9 });
      body.lookAt(viewer());
      yield* body.hold(between(0.7, 1.4));
      body.lookAt(null);
      body.setPose("lie", { headPitch: 0.35, tailWave: 0.7 });
    }
  }

  // The front of the room, where it can be seen best.
  const front = () => {
    const edge = Math.max(...pet.nav.stage.map((c) => c.x + c.z));
    return pick(pet.nav.stage.filter((c) => c.x + c.z > edge * 0.7));
  };

  // ---- Fetch -----------------------------------------------------------------------

  // Where the dog stands when it takes the ball.
  function besideBall() {
    const { at } = ball;
    const reach = (c) => Math.abs(Math.hypot(c.x - at.x, c.z - at.z) - MOUTH_REACH);
    return pet.nav.cells.filter((c) => reach(c) < 0.16 && pet.nav.open([c, { x: at.x, z: at.z }]))
      .sort((a, b) => Math.hypot(a.x - pos.x, a.z - pos.z) - Math.hypot(b.x - pos.x, b.z - pos.z))[0];
  }

  // Takes the ball into its mouth. Returns whether it has it.
  function* grab(speed) {
    ball.wanted = true;
    for (let tries = 0; tries < 3; tries++) {
      while (ball.flying) yield;
      const place = besideBall();
      if (!place || !(yield* walkTo(place, { speed }))) return false;
      yield* body.turnTo(towards(ball.at), 5);
      if (ball.flying || Math.hypot(ball.at.x - pos.x, ball.at.z - pos.z) > MOUTH_REACH + 0.25) continue;
      body.lookAt(null);
      body.setPose("low", { mouth: 0.6 });
      yield* body.hold(0.32);
      ball.take();
      yield* body.hold(0.22);
      body.setPose("stand", { mouth: 0.45, tail: 1.3, tailWave: 1.1 });
      yield* body.hold(0.3);
      return true;
    }
    return false;
  }

  // thrown: someone else threw it. Otherwise it starts the game itself.
  function* fetch(thrown = false) {
    if (!thrown) {
      if (!(yield* grab(1.3))) return;
      yield* bring();
    }
    for (let round = 0; round < 3; round++) {
      if (!thrown) {
        // Asks for a throw, and helps itself if nobody does it.
        yield* playBow();
        yield* bark(2);
        body.setPose("stand", { tailWave: 1.2 });
        body.lookAt(viewer());
        yield* body.hold(between(1.2, 2.2));
        yield* body.turnTo(towards(ball.at), 5);
        body.setPose("low");
        yield* body.hold(0.25);
        if (!ball.toss(pet.nav, 0.45)) return;
        extra.headPitch -= 0.3;
      } else {
        if (body.poseName !== "stand") body.setPose("stand", { tailWave: 1.2 });
        yield* body.turnTo(towards(ball.goal), 6);
      }
      thrown = false;
      body.lookAt(ball.at);
      yield* body.hold(0.3);
      if (!(yield* grab(RUN))) return;
      yield* bring();
      if (Math.random() < 0.35) break;
    }
    yield* pant(between(3, 5));
  }

  function* bring() {
    yield* walkTo(front(), { speed: 1.5, tail: { mouth: 0.45, tail: 1.3, tailWave: 1.1 } });
    if (!ball.held) return;
    yield* faceViewer(0.3);
    body.setPose("low", { mouth: 0.45 });
    yield* body.hold(0.35);
    ball.drop(pet.nav);
    body.setPose("stand", { mouth: 0.4, tongue: 1, tailWave: 1.2 });
    body.lookAt(viewer());
    yield* body.hold(1);
    body.lookAt(null);
  }

  return {
    speak: () => bark(2),
    * idle() { yield* pick([givePaw, () => pant(5), tilt])(); },
    beforeSleep: dig,
    afterStretch: shake,
    // It dreams: paws and tail twitch now and then.
    dream(t) {
      const running = Math.max(0, Math.sin(t * 0.55) - 0.55) * 2;
      if (!running) return;
      extraPaws.frontL = [Math.sin(t * 19) * 0.022 * running, 0, Math.cos(t * 19) * 0.022 * running];
      extraPaws.backL = [Math.sin(t * 19 + 2) * 0.02 * running, 0, 0];
      extra.tailWave += running * 0.3;
      extra.mouth += Math.max(0, Math.sin(t * 9)) * 0.12 * running;
    },
    // How it sits around: often panting.
    sitting: () => (Math.random() < 0.55 ? { mouth: 0.45, tongue: 1, tailWave: 0.8 } : { tailWave: 0.5 }),
    pleased: { mouth: 0.45, tongue: 1, tailWave: 1.3 },
    stalks: false,
    // Dogs belong on soft things, and take no detours over tables.
    climbs: (seat) => Boolean(seat.soft && !seat.via && seat.id !== "chair"),
    * onSeat() {},
    acts: {
      aquarium: { chance: 0.6, close: true, run: barkAt },
      hamster: { chance: 0.6, close: true, run: barkAt },
      toytrain: { chance: 0.75, close: false, run: barkAt },
      retrotv: { chance: 0.4, close: false, run: barkAt },
    },
    fetch,
    // What it does when somebody taps these.
    toys: { dogbed: "chew" },
    plans: {
      chew: {
        weight: () => (pet.nav.seats.has("dogbed") ? 1.3 : 0),
        * run() {
          if (!(yield* climbUp({ id: "dogbed" }))) return;
          yield* chew();
          yield* sit(between(2, 4));
        },
      },
      fetch: {
        weight: () => (ball.shown ? 1.8 : 0),
        run: () => fetch(),
      },
      sniffAround: {
        weight: () => 1,
        * run() {
          // Follows a trail that only a nose can see.
          for (let i = 0; i < 2; i++) {
            yield* walkTo(pet.strollGoal(), { speed: 0.6, look: false, tail: { headPitch: 0.62, headUp: -0.24, headAhead: 0.06, lift: -0.03, tailWave: 0.8 } });
            yield* pet.sniff();
          }
          if (Math.random() < 0.4) yield* dig();
          yield* faceViewer(0.7);
          yield* tilt();
          yield* sit(between(1, 3));
        },
      },
      zoomies: {
        weight: () => (pet.seat ? 0 : 0.35),
        * run() {
          yield* playBow();
          for (let i = 0; i < 4; i++) yield* walkTo(pet.strollGoal(), { speed: RUN });
          yield* faceViewer(0.6);
          yield* pant(between(4, 6));
        },
      },
      shake: {
        weight: () => 0.4,
        * run() {
          yield* faceViewer(0.8);
          yield* shake();
          yield* sit(between(1, 3));
        },
      },
      greet: {
        weight: () => 1.1,
        * run() {
          yield* walkTo(front(), { speed: 1.5 });
          yield* faceViewer(0.2);
          body.setPose("sit", { tailWave: 1 });
          body.lookAt(viewer());
          yield* body.hold(0.7);
          yield* bark(2);
          yield* body.hold(0.5);
          if (Math.random() < 0.5) yield* givePaw();
          else yield* tilt();
          yield* pant(between(2, 4));
        },
      },
    },
  };

  function* barkAt(id, sight) {
    yield* tilt();
    for (let i = 0; i < 2; i++) {
      focus(id, sight);
      body.setPose("sit", { tailWave: 1.1 });
      yield* bark(2, () => touch(id, "bark"));
      yield* body.hold(between(0.5, 1));
    }
  }
}

// See room-cat.js.
export const DOG = {
  model: DOG_MODEL,
  poses: DOG_POSES,
  paws: DOG_PAWS,
  walkSpeed: 1.1,
  wag: {
    hips: 0.07,
    speed: (wave, walking) => (walking ? 11 : 3 + wave * 11),
    // A short tail swings as a whole.
    angle: (wave, phase, i) => (0.03 + wave * (i < 3 ? 0.17 : 0.07)) * Math.sin(phase - i * 0.22),
  },
  floppyEars: true,
  pants: true,
  playsBall: true,
  manners,
};
