// The ball the dog plays with: it lies around, flies and bounces when somebody throws
// it, and hangs in the dog's mouth when it is brought back.
import * as THREE from "three";
import { ModelBuilder, ellipsoid } from "./room-geometry.js";
import { mixColor } from "./room-pet-model.js";

const RADIUS = 0.13;
const IN_MOUTH = [0, -0.035, 0.485]; // in head space
const TOUCH_RADIUS = 0.3; // fingers are bigger than the ball
const RED = 0xe8574a;
const STRIPE = 0xfff0d4;
const BOUNCES = [1, 0.42, 0.2, 0.1]; // length and height of each hop
const { clamp, lerp } = THREE.MathUtils;

export function createBall(parent, material, head) {
  const b = new ModelBuilder();
  b.add(ellipsoid(RADIUS, RADIUS, RADIUS, 28), RED, {
    rough: 0.5, paint: (x, y) => mixColor(RED, STRIPE, clamp((RADIUS * 0.27 - Math.abs(y)) / 0.012, 0, 1)),
  });
  const mesh = new THREE.Mesh(b.build(), material);
  mesh.receiveShadow = true;
  mesh.visible = false;
  mesh.raycast = () => {};
  const hand = new THREE.Mesh(new THREE.SphereGeometry(TOUCH_RADIUS, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
  mesh.add(hand);
  parent.add(mesh);

  const at = mesh.position;
  const goal = new THREE.Vector3();
  const before = new THREE.Vector3();
  const axis = new THREE.Vector3();
  const spin = new THREE.Quaternion();
  const mouth = new THREE.Vector3();
  let nav = null;
  let flight = null; // { from, t, hops: [{ start, end, from, to, height }] }
  let held = 0; // 0: no, up to 1: in the mouth
  let wanted = false; // the dog is after it, so it must not kick it away

  const rest = (x, z) => (nav ? nav.floorAt(x, z) : 0) + RADIUS;

  // Flies to a point on the floor and rolls out there.
  function fly(to, height) {
    const from = at.clone();
    goal.set(to.x, rest(to.x, to.z), to.z);
    const hops = [];
    const total = BOUNCES.reduce((sum, k) => sum + k, 0);
    let start = 0;
    let gone = 0;
    for (const k of BOUNCES) {
      const seconds = Math.max(0.12, 1.05 * Math.sqrt(Math.max(height, 0.05)) * Math.sqrt(k));
      hops.push({ start, end: start + seconds, from: gone / total, to: (gone + k) / total, height: height * k });
      start += seconds;
      gone += k;
    }
    flight = { from, t: 0, hops };
  }

  // A place it can roll to in a straight line, or null.
  function lane(map, near, far, towards) {
    const here = { x: at.x, z: at.z };
    const ends = map.stage.filter((c) => {
      const d = Math.hypot(c.x - at.x, c.z - at.z);
      if (d < near || d > far || !map.open([here, c])) return false;
      return !towards || ((c.x - at.x) * towards.x + (c.z - at.z) * towards.z) / d > 0.6;
    });
    return ends.length ? ends[Math.floor(Math.random() * ends.length)] : null;
  }

  return {
    at, goal,
    radius: RADIUS,
    get shown() { return mesh.visible; },
    get flying() { return flight !== null; },
    get held() { return held > 0; },
    get wanted() { return wanted; },
    set wanted(value) { wanted = value; },
    owns: (part) => part === hand,

    setNav(next) {
      nav = next;
      if (!nav.cells.length || held) return;
      // Its first place, or a new one if furniture stands there now.
      if (!mesh.visible || !nav.isFree(at.x, at.z)) {
        const cell = mesh.visible ? nav.nearest(at.x, at.z) : nav.stage[Math.floor(Math.random() * nav.stage.length)];
        flight = null;
        at.set(cell.x, rest(cell.x, cell.z), cell.z);
        goal.copy(at);
        mesh.visible = true;
      } else if (!flight) at.y = rest(at.x, at.z);
    },

    // Throws it somewhere. Returns false if there is no room for that.
    toss(map, height = 0.9) {
      const to = lane(map, 1.8, 5) || lane(map, 0.8, 5);
      if (!to) return false;
      held = 0;
      fly(to, height);
      return true;
    },
    take() {
      flight = null;
      held = 0.001;
    },
    // heading: the way it rolls, a little out of reach.
    drop(map, heading = null) {
      if (!held) return;
      held = 0;
      wanted = false;
      const cell = map.isFree(at.x, at.z) ? at : map.nearest(at.x, at.z) || at;
      const ahead = heading === null ? cell : { x: cell.x + Math.sin(heading) * 0.35, z: cell.z + Math.cos(heading) * 0.35 };
      fly(map.open([cell, ahead]) ? ahead : cell, 0.05);
    },

    // walker: where the dog is while it walks, or null.
    update(dt, walker) {
      before.copy(at);
      if (held) {
        held = Math.min(1, held + dt * 6);
        mouth.set(...IN_MOUTH).applyQuaternion(head.quaternion).add(head.position);
        head.parent.localToWorld(mouth);
        at.lerp(mouth, held === 1 ? 1 : 1 - Math.exp(-dt * 22));
        return;
      }
      if (flight) {
        flight.t += dt;
        const hop = flight.hops.find((h) => flight.t < h.end);
        if (!hop) {
          at.copy(goal);
          flight = null;
        } else {
          const u = clamp((flight.t - hop.start) / (hop.end - hop.start), 0, 1);
          const way = lerp(hop.from, hop.to, u);
          at.x = lerp(flight.from.x, goal.x, way);
          at.z = lerp(flight.from.z, goal.z, way);
          const floor = rest(at.x, at.z);
          // The first hop starts at the height from which it was thrown.
          const base = hop.start === 0 ? lerp(Math.max(floor, flight.from.y), floor, u) : floor;
          at.y = base + 4 * u * (1 - u) * hop.height;
        }
      } else if (walker && !wanted && nav && Math.hypot(walker.x - at.x, walker.z - at.z) < 0.42) {
        // Kicked out of the way.
        const d = Math.hypot(at.x - walker.x, at.z - walker.z) || 1;
        const to = lane(nav, 0.5, 1.6, { x: (at.x - walker.x) / d, z: (at.z - walker.z) / d }) || lane(nav, 0.5, 1.6);
        if (to) fly(to, 0.06);
      }
      // Rolls as far as it moves.
      axis.set(at.z - before.z, 0, before.x - at.x);
      const way = axis.length();
      if (way > 1e-5) mesh.quaternion.premultiply(spin.setFromAxisAngle(axis.divideScalar(way), way / RADIUS));
    },

    dispose() {
      hand.geometry.dispose();
      hand.material.dispose();
    },
  };
}
