// The cat's body: one seamless furry skin over a set of bones, plus its face.
// Modelled standing, facing +z. room-cat-rig.js bends it.
import * as THREE from "three";
import { TEXTURE, ModelBuilder, ellipsoid, meshField, sdf, tube } from "./room-geometry.js";

const COLOR = {
  fur: 0xf2a044,
  furLight: 0xf9c27c,
  stripe: 0xd5742a,
  white: 0xfff7ec,
  pink: 0xf6a9a0,
  nose: 0xe9857a,
  ink: 0x3a2320,
  mouth: 0xb8505a,
};

export const TAIL_BONES = 8;
const TAIL_FROM = [0, 0.56, -0.44];
const TAIL_STEP = 0.118;
const LEG_X = { front: 0.125, back: 0.14 };

// Joint positions while standing.
export const JOINTS = {
  hips: [0, 0.46, -0.27],
  belly: [0, 0.46, -0.08],
  chest: [0, 0.48, 0.12],
  neck: [0, 0.6, 0.27],
  head: [0, 0.78, 0.36],
};
for (const [side, s] of [["L", 1], ["R", -1]]) {
  JOINTS[`ear${side}`] = [s * 0.21, 1.1, 0.4];
  JOINTS[`front${side}1`] = [s * LEG_X.front, 0.42, 0.2];
  JOINTS[`front${side}2`] = [s * LEG_X.front, 0.24, 0.17];
  JOINTS[`front${side}3`] = [s * LEG_X.front, 0.08, 0.2];
  JOINTS[`back${side}1`] = [s * LEG_X.back, 0.4, -0.28];
  JOINTS[`back${side}2`] = [s * LEG_X.back, 0.24, -0.2];
  JOINTS[`back${side}3`] = [s * LEG_X.back, 0.08, -0.3];
}
// The tail is modelled pointing up, where it is out of the way of everything else.
for (let i = 0; i < TAIL_BONES; i++) JOINTS[`tail${i}`] = [0, TAIL_FROM[1] + i * TAIL_STEP, TAIL_FROM[2] - 0.03 * Math.min(i, 2)];
export const BONES = Object.keys(JOINTS);

const smoothMax = (a, b, k) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.max(a, b) + h * h * k * 0.25;
};

function ear(s) {
  // A flattened cone with a hollow front.
  const cone = sdf.capsule([s * 0.2, 1.06, 0], [s * 0.285, 1.33, 0], 0.142, 0.028);
  const hollow = sdf.ellipsoid([s * 0.235, 1.15, 0.095], [0.08, 0.135, 0.06]);
  return (x, y, z) => smoothMax(cone(x, y, (z - 0.4) * 1.45) * 0.85, -hollow(x, y, z - 0.4), 0.03);
}

function parts() {
  const p = [];
  const add = (bone, group, shape) => p.push({ bone, group, shape });
  add("hips", "torso", sdf.ellipsoid([0, 0.455, -0.28], [0.228, 0.222, 0.235]));
  add("belly", "torso", sdf.ellipsoid([0, 0.445, -0.06], [0.222, 0.212, 0.24]));
  add("chest", "torso", sdf.ellipsoid([0, 0.47, 0.17], [0.208, 0.222, 0.205]));
  add("neck", "torso", sdf.capsule([0, 0.54, 0.2], [0, 0.68, 0.3], 0.185));
  add("head", "head", sdf.ellipsoid([0, 0.91, 0.42], [0.355, 0.295, 0.285]));
  for (const s of [-1, 1]) {
    add("head", "head", sdf.ellipsoid([s * 0.17, 0.82, 0.48], [0.185, 0.145, 0.18]));
    add("head", "head", sdf.ellipsoid([s * 0.052, 0.805, 0.675], [0.078, 0.06, 0.065]));
  }
  // Fluffy cheeks and a ruff on the chest.
  for (const s of [-1, 1]) add("head", "head", sdf.capsule([s * 0.24, 0.84, 0.44], [s * 0.335, 0.785, 0.42], 0.11, 0.05));
  add("chest", "torso", sdf.ellipsoid([0, 0.55, 0.3], [0.15, 0.14, 0.1]));
  add("head", "head", sdf.ellipsoid([0, 0.765, 0.65], [0.07, 0.045, 0.06]));
  for (const [side, s] of [["L", 1], ["R", -1]]) {
    add(`ear${side}`, `ear${side}`, ear(s));
    const j = (name) => JOINTS[`${name}`];
    add(`front${side}1`, `leg${side}`, sdf.capsule(j(`front${side}1`), j(`front${side}2`), 0.1, 0.086));
    add(`front${side}2`, `leg${side}`, sdf.capsule(j(`front${side}2`), [s * LEG_X.front, 0.09, 0.2], 0.086, 0.08));
    add(`front${side}3`, `leg${side}`, sdf.ellipsoid([s * LEG_X.front, 0.066, 0.235], [0.093, 0.068, 0.118]));
    add(`back${side}1`, `leg${side}`, sdf.ellipsoid([s * 0.15, 0.36, -0.27], [0.115, 0.175, 0.165]));
    add(`back${side}2`, `leg${side}`, sdf.capsule(j(`back${side}2`), [s * LEG_X.back, 0.09, -0.3], 0.088, 0.072));
    add(`back${side}3`, `leg${side}`, sdf.ellipsoid([s * LEG_X.back, 0.064, -0.25], [0.092, 0.066, 0.135]));
  }
  for (let i = 0; i < TAIL_BONES; i++) {
    const from = JOINTS[`tail${i}`];
    const to = JOINTS[`tail${i + 1}`] || [from[0], from[1] + 0.06, from[2]];
    const r = 0.062 + 0.034 * Math.sin(Math.min(1, (i + 0.6) / TAIL_BONES) * Math.PI * 0.8);
    add(`tail${i}`, "tail", sdf.capsule(from, to, r));
  }
  return p;
}

const BLEND = { torso: 0.12, head: 0.09, earL: 0.03, earR: 0.03, legL: 0.05, legR: 0.05, tail: 0.02 };

function fieldOf(all) {
  const groups = {};
  for (const [name, k] of Object.entries(BLEND)) {
    groups[name] = sdf.union(k, ...all.filter((p) => p.group === name).map((p) => p.shape));
  }
  // The legs stay apart from each other, but flow into the body.
  const legs = sdf.union(0.01, groups.legL, groups.legR);
  const body = sdf.union(0.07, groups.torso, legs, groups.tail);
  const head = sdf.union(0.05, groups.head, sdf.union(0.01, groups.earL, groups.earR));
  return { field: sdf.union(0.07, body, head), groups };
}

const mixColor = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), Math.min(1, Math.max(0, t))).getHex();
// Smooth step from 0 at a to 1 at b; a may be the larger one.
const step = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function coat(groups) {
  return (x, y, z, n) => {
    const side = Math.abs(x);
    const { stripe, fur, white, furLight, pink } = COLOR;
    const ears = Math.min(groups.earL(x, y, z), groups.earR(x, y, z));
    if (groups.tail(x, y, z) < 0.012 && z < -0.4 && y > 0.64) {
      const t = (y - TAIL_FROM[1]) / (TAIL_STEP * TAIL_BONES);
      return mixColor(mixColor(fur, stripe, step(0.35, 0.6, Math.sin(t * 27))), white, step(0.8, 0.84, t));
    }
    if (groups.head(x, y, z) < 0.02 || ears < 0.01) {
      if (ears < 0.012 && y > 1.13) {
        const inside = step(0.35, 0.65, n.z) * step(0.115, 0.085, Math.abs(side - 0.235 - (y - 1.15) * 0.2));
        return mixColor(fur, pink, inside * step(1.32, 1.26, y));
      }
      // White muzzle that narrows to a blaze between the eyes.
      const blaze = y < 0.86 ? 0.2 - Math.max(0, y - 0.79) * 1.9 : Math.max(0.012, 0.067 - (y - 0.86) * 0.33);
      const mask = z > 0.42 ? step(blaze + 0.018, blaze - 0.018, side) * step(1.05, 1.0, y) : 0;
      const chin = step(0.76, 0.72, y) * step(0.3, 0.45, z);
      // Three stripes on the forehead and two on each cheek.
      const middle = step(0.03, 0.018, side) * step(1.03, 1.07, y) * step(-0.05, 0.1, z);
      const next = step(0.026, 0.014, Math.abs(side - 0.1)) * step(1.06, 1.1, y) * step(0.1, 0.2, z);
      const cheeks = step(0.27, 0.3, side) * step(0.45, 0.75, Math.sin((y - 0.05 * side) * 58)) * step(0.72, 0.76, y) * step(0.98, 0.95, y);
      const base = mixColor(fur, stripe, Math.max(middle, next, cheeks));
      return mixColor(base, white, Math.max(mask, chin));
    }
    const paw = y < 0.3 ? step(0.15, 0.125, y) : 0;
    const bib = step(0.12, 0.24, z) * step(0.6, 0.5, y + side * 0.9 - (z - 0.2) * 0.5);
    const belly = step(0.31, 0.26, y) * step(0.16, 0.12, side);
    const bands = step(0.3, 0.62, Math.sin(z * 31 + side * 3 + 0.6)) * step(0.36, 0.48, y) * step(0.3, 0.2, z);
    const legs = y < 0.36 && side > 0.05 ? step(0.55, 0.8, Math.sin(y * 62)) * step(0.17, 0.2, y) * 0.8 : 0;
    const spine = step(0.05, 0.03, side) * step(0.6, 0.64, y) * step(0.2, 0.1, z);
    const base = mixColor(mixColor(fur, furLight, step(0.42, 0.28, y) * 0.5), stripe, Math.max(bands, legs, spine));
    return mixColor(base, white, Math.max(paw, bib, belly));
  };
}

// How long the fur is: short in the face and on the paws, long on cheeks, chest and tail.
function furLength(groups, x, y, z) {
  const side = Math.abs(x);
  if (groups.tail(x, y, z) < 0.02 && y > 0.6 && z < -0.4) return 0.042 + 0.016 * step(0.6, 0.9, y);
  if (Math.min(groups.earL(x, y, z), groups.earR(x, y, z)) < 0.012 && y > 1.13) return 0.012;
  if (groups.head(x, y, z) < 0.03) {
    const face = step(0.52, 0.62, z) * step(0.3, 0.22, side) * step(1.02, 0.94, y);
    const cheek = step(0.24, 0.33, side) * step(0.92, 0.82, y);
    return THREE.MathUtils.lerp(0.026 + 0.018 * cheek, 0.005, face);
  }
  const legs = step(0.3, 0.16, y);
  const ruff = step(0.18, 0.3, z) * step(0.4, 0.48, y);
  return THREE.MathUtils.lerp(0.036 + 0.018 * ruff, 0.011, legs);
}

// Each point follows the parts it is closest to.
function skin(geometry, all) {
  const p = geometry.attributes.position;
  const indices = new Uint16Array(p.count * 4);
  const weights = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) {
    const nearest = new Map();
    for (const { bone, shape } of all) {
      const d = shape(p.getX(i), p.getY(i), p.getZ(i));
      if (d < (nearest.get(bone) ?? Infinity)) nearest.set(bone, d);
    }
    const best = [...nearest].sort((a, b) => a[1] - b[1]).slice(0, 4);
    const pull = best.map(([, d]) => Math.exp(-(d - best[0][1]) / 0.032));
    const total = pull.reduce((a, b) => a + b, 0);
    best.forEach(([bone], k) => {
      indices[i * 4 + k] = BONES.indexOf(bone);
      weights[i * 4 + k] = pull[k] / total;
    });
  }
  geometry.setAttribute("skinIndex", new THREE.BufferAttribute(indices, 4));
  geometry.setAttribute("skinWeight", new THREE.BufferAttribute(weights, 4));
}

function buildSkin() {
  const all = parts();
  const { field, groups } = fieldOf(all);
  const cell = 0.026;
  const mesh = meshField(field, [[-17 * cell, -0.04, -0.68], [17 * cell, 1.62, 0.8]], cell);
  const b = new ModelBuilder();
  b.add(mesh, COLOR.fur, { rough: 0.95, texture: TEXTURE.fur, paint: coat(groups) });
  const geometry = b.build();
  skin(geometry, all);
  const p = geometry.attributes.position;
  const fur = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) fur[i] = furLength(groups, p.getX(i), p.getY(i), p.getZ(i));
  geometry.setAttribute("fur", new THREE.BufferAttribute(fur, 1));
  return { geometry, face: faceOf(groups.head) };
}

// Finds the surface of the head in front of (x, y), and which way it faces.
function faceOf(head) {
  return (x, y) => {
    let near = 0.4;
    let far = 0.9;
    for (let i = 0; i < 24; i++) {
      const mid = (near + far) / 2;
      if (head(x, y, mid) < 0) near = mid;
      else far = mid;
    }
    const e = 0.01;
    const slope = [head(x + e, y, near) - head(x - e, y, near), head(x, y + e, near) - head(x, y - e, near), head(x, y, near + e) - head(x, y, near - e)];
    return { z: near, yaw: Math.atan2(slope[0], slope[2]), pitch: -Math.atan2(slope[1], Math.hypot(slope[0], slope[2])) };
  };
}

const FACE_LIFT = 0.006; // above the short fur of the face
const EYE = { x: 0.158, y: 0.905 };

// Meshes of the face, in head space. Eyes and mouth are apart, so they can move.
function buildFace(face) {
  const [hx, hy, hz] = JOINTS.head;
  const build = (fn) => {
    const b = new ModelBuilder();
    fn(b);
    return b.build();
  };
  // Curve that lies on the face.
  const line = (points, radius, lift = 0.004) =>
    tube(points.map(([x, y]) => [x - hx, y - hy, face(x, y).z + lift + FACE_LIFT - hz]), radius, { segments: 14, sides: 6 });

  const eyes = [1, -1].map((s) => {
    const spot = face(s * EYE.x, EYE.y);
    const arc = (bend) => build((b) => {
      const w = 0.062;
      b.add(line([[-w, 0], [-w * 0.5, bend * 0.75], [0, bend], [w * 0.5, bend * 0.75], [w, 0]].map(([x, y]) => [s * EYE.x + x, EYE.y - 0.01 + y]), 0.0125), COLOR.ink, { rough: 0.6 });
    });
    return {
      at: [s * EYE.x - hx, EYE.y - hy, spot.z + FACE_LIFT - hz],
      rot: [spot.pitch * 0.6, spot.yaw * 0.75, 0],
      open: build((b) => {
        b.add(ellipsoid(0.066, 0.083, 0.03, 26), COLOR.ink, {
          rough: 0.18,
          // A warm shimmer in the lower half.
          paint: (x, y) => mixColor(COLOR.ink, 0x9a5a2c, step(0.0, -0.075, y) * 0.75),
        });
        b.add(ellipsoid(0.021, 0.025, 0.008, 12), 0xffffff, { at: [0.021, 0.032, 0.026], glow: 0.9, rough: 0.3 });
        b.add(ellipsoid(0.0105, 0.012, 0.006, 10), 0xffffff, { at: [-0.024, -0.03, 0.0265], glow: 0.7, rough: 0.3 });
      }),
      closed: arc(-0.028),
      happy: arc(0.036),
    };
  });

  const still = build((b) => {
    const noseAt = face(0, 0.838);
    b.add(ellipsoid(0.034, 0.023, 0.022, 14), COLOR.nose, {
      at: [0, 0.842 - hy, noseAt.z - hz + 0.004 + FACE_LIFT], rough: 0.35,
      paint: (x, y) => (y > 0.008 ? 0xf2a097 : null),
    });
    for (const s of [-1, 1]) {
      b.add(line([[0, 0.815], [s * 0.012, 0.793], [s * 0.038, 0.783], [s * 0.064, 0.795]], 0.0072), COLOR.ink, { rough: 0.7 });
      const cheek = face(s * 0.245, 0.815);
      b.add(ellipsoid(0.05, 0.029, 0.01, 14), 0xf9a58c, { at: [s * 0.245, 0.815 - hy, cheek.z - hz + FACE_LIFT], rot: [cheek.pitch, cheek.yaw, 0], rough: 1 });
      for (const [y, rise] of [[0.822, 0.035], [0.795, -0.015]]) {
        const from = face(s * 0.115, y);
        b.add(tube([[s * 0.115, y - hy, from.z - hz], [s * 0.26, y + rise * 0.7 - hy, from.z - hz + 0.025], [s * 0.41, y + rise - hy, from.z - hz - 0.04]], 0.0042, { segments: 8, sides: 5 }), COLOR.white, { rough: 0.6 });
      }
    }
  });

  const lip = face(0, 0.775);
  const mouth = build((b) => {
    b.add(ellipsoid(0.045, 0.045, 0.02, 18), COLOR.mouth, { rough: 0.7 });
    b.add(ellipsoid(0.03, 0.024, 0.018, 14), 0xf58f94, { at: [0, -0.018, 0.008], rough: 0.5 });
  });
  // Shown while the cat licks itself.
  const tongue = build((b) => b.add(ellipsoid(0.026, 0.034, 0.014, 14), 0xf58f94, { at: [0, -0.02, 0], rough: 0.45 }));
  const mouthAt = [0, 0.782 - hy, lip.z - hz + 0.004 + FACE_LIFT];
  return { eyes, still, mouth, tongue, mouthAt };
}

// The coat: the skin again and again, each layer a little further out. The shader
// leaves only strands of hair of each layer (see createFurMaterial).
export const FUR_LAYERS = 14;

function buildFur(skinGeometry) {
  const g = new THREE.InstancedBufferGeometry();
  for (const [name, attribute] of Object.entries(skinGeometry.attributes)) g.setAttribute(name, attribute);
  g.setIndex(skinGeometry.index);
  g.setAttribute("layer", new THREE.InstancedBufferAttribute(Float32Array.from({ length: FUR_LAYERS }, (_, i) => (i + 1) / FUR_LAYERS), 1));
  g.instanceCount = FUR_LAYERS;
  return g;
}

let cached = null;

export function catGeometry() {
  if (!cached) {
    const { geometry, face } = buildSkin();
    cached = { skin: geometry, fur: buildFur(geometry), face: buildFace(face) };
  }
  return cached;
}
