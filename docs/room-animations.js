// Items with moving parts: fire, candles, fish and the toy train. The parts are
// meshes of their own that receive light but cast no shadow, so that the shadow
// maps of the room can rest while they move.
import * as THREE from "three";
import { ModelBuilder } from "./room-geometry.js";
import {
  CAKE_FLAMES, CANDLE_FLAMES, FIREPLACE_FLAMES, TANK, TRACK_RADIUS, TRAIN_CARS, TRAIN_CHIMNEY, buildFish, buildFishTail, buildFlame, buildWaterPlant,
} from "./room-models-cozy.js";

const TAU = Math.PI * 2;
const TRAIN_SECONDS_PER_ROUND = 11;
const CAR_DISTANCE = 0.62;

function part(parent, material, build, at = [0, 0, 0]) {
  const b = new ModelBuilder();
  build(b);
  const mesh = new THREE.Mesh(b.build(), material);
  mesh.receiveShadow = true;
  mesh.position.set(...at);
  parent.add(mesh);
  return mesh;
}

// A soft round dot for sparks, bubbles and smoke. Unlike the halos of lamps it is
// hidden by whatever stands in front of it.
function dot(parent, map, color) {
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map, color, transparent: true, opacity: 0, depthWrite: false }));
  sprite.raycast = () => {};
  parent.add(sprite);
  return sprite;
}

function flames(list, { body }) {
  // Fire is not lit by anything, so it keeps its colours next to its own light.
  const fire = new THREE.MeshBasicMaterial({ vertexColors: true });
  const meshes = list.map((f) => part(body, fire, buildFlame(f.size), f.at));
  return (time) => meshes.forEach((mesh, i) => {
    const flare = 0.14 * Math.sin(time * 7.3 + i * 2.1) + 0.09 * Math.sin(time * 12.7 + i * 4.4);
    mesh.scale.set(1 - flare * 0.45, 1 + flare, 1 - flare * 0.45);
    mesh.rotation.z = 0.09 * Math.sin(time * 4.1 + i * 1.7) + 0.05 * Math.sin(time * 9.2 + i);
  });
}

function fireplace(item) {
  const burn = flames(FIREPLACE_FLAMES, item);
  const sparks = [0, 1, 2, 3].map(() => dot(item.body, item.halo, 0xff9a30));
  return (time) => {
    burn(time);
    sparks.forEach((spark, i) => {
      const t = (time * 0.55 + i * 0.27) % 1;
      spark.scale.setScalar(0.13);
      spark.position.set(Math.sin(i * 2.4 + Math.floor(time * 0.55 + i * 0.27)) * 0.3 + Math.sin(time * 3 + i) * 0.04, 0.75 + t * 0.6, 0.3);
      spark.material.opacity = Math.sin(t * Math.PI);
    });
  };
}

function aquarium({ body, material, halo }) {
  const plants = TANK.plants.map(([x, z, height]) => part(body, material, buildWaterPlant(height), [x, 0.22, z]));
  const fish = [[0xff9a4a, 1.1, 0.68, 0.0, 0.42], [0xffc94f, 0.85, 0.46, 2.6, -0.34]].map(([color, size, y, phase, speed]) => {
    const group = new THREE.Group();
    group.scale.setScalar(size);
    body.add(group);
    part(group, material, buildFish(color));
    const tail = part(group, material, buildFishTail(color), [-0.16, 0, 0]);
    return { group, tail, y, phase, speed };
  });
  const bubbles = [0, 1, 2, 3, 4].map(() => dot(body, halo, 0xf2fbff));
  return (time) => {
    plants.forEach((plant, i) => { plant.rotation.z = 0.12 * Math.sin(time * 1.1 + i * 1.3); });
    for (const { group, tail, y, phase, speed } of fish) {
      // Flat ovals through the tank, nose first.
      const a = time * speed + phase;
      const direction = Math.sign(speed);
      group.position.set(Math.cos(a) * 0.36, y + 0.05 * Math.sin(time * 0.9 + phase), Math.sin(a) * 0.13 + 0.05);
      group.rotation.y = Math.atan2(-Math.cos(a) * 0.13 * direction, -Math.sin(a) * 0.36 * direction);
      tail.rotation.y = 0.5 * Math.sin(time * 7 + phase);
    }
    bubbles.forEach((bubble, i) => {
      const t = (time * 0.3 + i / 5) % 1;
      bubble.scale.setScalar(0.1 + (i % 3) * 0.02);
      bubble.position.set(TANK.bubbles[0] + Math.sin(time * 2 + i * 2) * 0.03, 0.28 + t * 0.7, TANK.bubbles[1]);
      bubble.material.opacity = Math.min(1, Math.sin(t * Math.PI) * 2);
    });
  };
}

function toyTrain({ body, material, halo }) {
  const cars = TRAIN_CARS.map((build) => {
    const car = part(body, material, build);
    const shade = new THREE.Mesh(
      new THREE.PlaneGeometry(0.95, 0.6),
      new THREE.MeshBasicMaterial({ map: halo, color: 0x4a2f3c, transparent: true, opacity: 0.75, depthWrite: false })
    );
    shade.rotation.x = -Math.PI / 2;
    shade.position.y = 0.04;
    shade.raycast = () => {};
    car.add(shade);
    return car;
  });
  const smoke = [0, 1, 2].map(() => dot(body, halo, 0xffffff));
  const chimney = new THREE.Vector3();
  const place = (object, angle) => {
    object.position.set(Math.sin(angle) * TRACK_RADIUS, 0.08, Math.cos(angle) * TRACK_RADIUS);
    object.rotation.y = angle + Math.PI;
  };
  const ghost = new THREE.Object3D();
  return (time) => {
    const angle = (time / TRAIN_SECONDS_PER_ROUND) * TAU;
    cars.forEach((car, i) => place(car, angle - (i * CAR_DISTANCE) / TRACK_RADIUS));
    smoke.forEach((puff, i) => {
      // A puff stays where the engine was when it left the chimney.
      const t = (time * 0.6 + i / 3) % 1;
      place(ghost, angle - ((t / 0.6) / TRAIN_SECONDS_PER_ROUND) * TAU);
      ghost.updateMatrix();
      chimney.set(...TRAIN_CHIMNEY).applyMatrix4(ghost.matrix);
      puff.position.set(chimney.x, chimney.y + t * 0.4, chimney.z);
      puff.scale.setScalar(0.3 + t * 0.5);
      puff.material.opacity = Math.min(1, Math.sin(t * Math.PI) * 1.6);
    });
  };
}

const ANIMATIONS = {
  fireplace,
  candles: (item) => flames(CANDLE_FLAMES, item),
  cake: (item) => flames(CAKE_FLAMES, item),
  aquarium,
  toytrain: toyTrain,
};

// item: { body, material, halo }. Returns update(time in seconds), or
// null for items that keep still.
export function createAnimation(id, item) {
  const update = ANIMATIONS[id]?.(item) ?? null;
  update?.(0);
  return update;
}
