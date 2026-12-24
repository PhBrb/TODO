// The cat: how it looks, holds itself and moves, and what only cats do.
import * as THREE from "three";
import { CAT_MODEL } from "./room-cat-model.js";
import { between, envelope, pick } from "./room-pet-mind.js";
import { PAWS, POSES } from "./room-pet-poses.js";

const { clamp } = THREE.MathUtils;

// What the cat does on its own account. pet: the tools that room-pet-mind.js gives it.
function manners(pet) {
  const { body, extra, extraPaws, pos, focus, viewer, touch, towards, point, floor, walkTo, faceViewer, sit, slowBlink } = pet;

  function* meow() {
    for (let t = 0; t < 0.65;) {
      t += yield;
      const wide = Math.sin(Math.PI * clamp(t / 0.65, 0, 1));
      extra.mouth += wide * 0.65;
      extra.headPitch -= wide * 0.14;
    }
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

  // Paws on the keyboard, eyes on the screen.
  function* type() {
    const { x, y, z, r } = pet.nav.center("laptop");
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

  return {
    speak: meow,
    idle: groom,
    beforeSleep: knead,
    // Then the other way: a high back.
    * afterStretch() {
      body.setPose("stand", { arch: 0.75, lift: 0.05, headPitch: 0.35, headUp: -0.06, eyes: 0.1, tail: 0.9 });
      yield* body.hold(0.9);
      body.setPose("stand");
      yield* body.hold(0.4);
    },
    dream() {},
    sitting: () => ({ tailWave: 0.35 }),
    pleased: { tailWave: 0.5 },
    stalks: true,
    climbs: () => true,
    * onSeat({ id }) {
      if (id === "laptop") yield* type();
    },
    // What it does when it watches something.
    acts: { aquarium: { chance: 0.7, close: true, run: tapGlass } },
    plans: {
      groom: {
        weight: () => 1.1,
        * run() {
          yield* faceViewer(0.45);
          yield* groom();
          yield* sit(between(1, 3));
        },
      },
      pounce: {
        weight: () => (pet.seat ? 0 : 0.7),
        * run() {
          // Something only cats can see.
          const goal = pet.nav.stage.filter((c) => {
            const d = Math.hypot(c.x - pos.x, c.z - pos.z);
            return d > 1.1 && d < 1.6 && pet.nav.path(pos, c)?.length === 1 && pet.nav.leap(pos, point(c.x, floor(c.x, c.z), c.z)) !== null;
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
          yield* body.jump(prey, floor, { hurry: true, arc: pet.nav.leap(pos, prey) });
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
          const front = pet.nav.stage.filter((c) => c.x + c.z > Math.max(...pet.nav.stage.map((k) => k.x + k.z)) * 0.72);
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
    },
  };
}

// A species: its body and postures, the way it moves its tail (speed of the wave,
// angle of each bone), and its manners.
export const CAT = {
  model: CAT_MODEL,
  poses: POSES,
  paws: PAWS,
  walkSpeed: 0.95,
  wag: {
    hips: 0, // how much the hips swing along
    speed: (wave, walking) => (walking ? 4.2 : 2.1 + wave),
    angle: (wave, phase, i, share) => (0.05 + wave * 0.22) * Math.sin(phase - i * 0.55) * (0.3 + share),
  },
  manners,
};
