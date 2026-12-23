// Lighting for the room. The soft, "rendered" look comes from an ambient light
// that really is a dome of light: DOME_SAMPLES tiny shadow maps are drawn from
// directions all around the open side of the room and stored in one atlas. The
// surface shader looks into each of them, which yields contact shadows, dark
// corners and big soft shadows for any arrangement of items. The atlas is only
// redrawn when something in the room moved, so a resting room costs nothing extra.
import * as THREE from "three";
import { createSunbeam } from "./room-sunbeam.js";

const GRID = 5;
const DOME_SAMPLES = GRID * GRID;
const TILE = 512;
// The way the sunlight travels.
const SUN_DIRECTION = new THREE.Vector3(1, -0.72, -0.72).normalize();
export const OCCLUDER_LAYER = 1;
// Values for the `grain` channel of a baked model: surfaces with faint tile joints.
export const TILED_FLOOR = -1;
export const TILED_WALL = -2;

function domeDirections() {
  const list = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < DOME_SAMPLES; i++) {
    // From straight up (y = 1) down to just above the horizon.
    const y = 1 - (i + 0.5) / DOME_SAMPLES * 0.88;
    const ring = Math.sqrt(1 - y * y);
    list.push(new THREE.Vector3(Math.cos(i * golden) * ring, y, Math.sin(i * golden) * ring));
  }
  return list;
}

const AMBIENT_PARS = /* glsl */ `
uniform highp sampler2DShadow uDomeMap;
uniform vec4 uDomeRows[${DOME_SAMPLES * 3}];
uniform vec3 uGlow;
varying vec3 vRoomPosition;
varying vec3 vRoomNormal;
varying vec3 vSurface;

float roomHash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

float roomNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(roomHash(i), roomHash(i + vec3(1, 0, 0)), f.x),
        mix(roomHash(i + vec3(0, 1, 0)), roomHash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(roomHash(i + vec3(0, 0, 1)), roomHash(i + vec3(1, 0, 1)), f.x),
        mix(roomHash(i + vec3(0, 1, 1)), roomHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}

// Look of one stone tile: every tile has its own shade, tint, brushed texture and
// a barely noticeable tilt. Changes the colour and returns the bent normal.
vec3 tileSurface(vec3 position, vec3 normal, bool isWall, inout vec3 color) {
  vec3 size = isWall ? vec3(1.0, 0.95, 1.0) : vec3(1.0, 0.8, 1.0);
  vec3 cell = floor((position - normal * 0.05) / size);
  float shade = roomHash(cell + 7.31);
  float tint = roomHash(cell * 1.7 + 31.7);
  float rare = roomHash(cell * 2.3 + 57.9);
  if (isWall) {
    // Walls vary mostly from column to column.
    float column = roomHash(vec3(cell.x, 4.0, cell.z) * 1.3 + 11.1);
    color *= 1.0 + 0.16 * (column - 0.5) + 0.12 * (shade - 0.5);
    color *= mix(vec3(1.03, 0.98, 1.0), vec3(0.87, 0.98, 1.08), tint);
    color *= 1.0 - vec3(0.13, 0.08, 0.02) * step(0.86, rare);
  } else {
    color *= 1.0 + 0.24 * (shade - 0.42);
    color *= mix(vec3(1.01, 0.96, 0.98), vec3(1.0, 1.04, 1.0), tint);
    color *= 1.0 - vec3(0.17, 0.23, 0.25) * step(0.86, rare);
  }

  // Brushed stone: soft clouds and fine strokes that start anew on each tile.
  vec3 local = position + cell * 3.17;
  bool turned = tint > 0.5;
  vec3 strokes = isWall ? vec3(5.0, 26.0, 5.0) : (turned ? vec3(26.0, 9.0, 4.0) : vec3(4.0, 9.0, 26.0));
  float clouds = roomNoise(local * 3.1) * 0.65 + roomNoise(local * 8.3) * 0.35;
  float brush = roomNoise(local * strokes);
  float pores = smoothstep(0.80, 0.92, roomNoise(local * 19.0));
  color *= 1.0 + (isWall ? 0.14 : 0.20) * (clouds - 0.5) + 0.10 * (brush - 0.5) - 0.07 * pores;

  // Shallow joints, a little deeper where four tiles meet, with worn light edges.
  vec3 offset = (fract(position / size - 0.5) - 0.5) * size;
  vec3 across = smoothstep(0.75, 0.35, abs(normal));
  // No joint along the top and bottom edges of the floor.
  if (!isWall) across.y *= step(0.4, abs(position.y)) * step(-1.3, position.y);
  vec3 dent = across * exp(-offset * offset / 0.0011);
  vec3 wide = across * exp(-offset * offset / 0.0035);
  float joint = max(dent.x, max(dent.y, dent.z));
  float crossing = wide.x * wide.y + wide.y * wide.z + wide.x * wide.z;
  vec3 rim = abs(offset) - 0.075;
  vec3 worn = across * exp(-rim * rim / 0.0008);
  color *= 1.0 + 0.07 * max(worn.x, max(worn.y, worn.z)) * (1.0 - joint);
  color *= 1.0 - (isWall ? vec3(0.20, 0.18, 0.10) : vec3(0.16, 0.24, 0.29)) * joint;
  color *= 1.0 - (isWall ? vec3(0.16, 0.15, 0.09) : vec3(0.16, 0.26, 0.32)) * min(1.0, crossing);

  vec3 tilt = (vec3(shade, tint, rare) - 0.5) * 0.09 * across;
  vec3 grit = (vec3(brush, clouds, pores) - 0.5) * 0.05 * across;
  return normalize(normal + tilt + grit - sign(offset) * smoothstep(0.0, 0.012, abs(offset)) * dent * 0.24);
}

vec3 roomAmbient(vec3 position, vec3 normal) {
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  vec3 origin = position + normal * 0.07;
  vec3 light = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < ${DOME_SAMPLES}; i++) {
    vec4 rx = uDomeRows[i * 3];
    vec4 ry = uDomeRows[i * 3 + 1];
    vec4 rz = uDomeRows[i * 3 + 2];
    vec3 dir = -normalize(rz.xyz);
    // The sky is a little brighter on the side of the sun.
    float key = max(0.0, dot(dir, vec3(-0.40, 0.62, 0.67)));
    float weight = 0.55 + 1.1 * key * key;
    total += weight * dir.y;
    float facing = dot(normal, dir);
    if (facing <= 0.0) continue;
    vec3 uvz = vec3(dot(rx, vec4(origin, 1.0)), dot(ry, vec4(origin, 1.0)), dot(rz, vec4(origin, 1.0)));
    float angle = 6.2831853 * fract(noise + float(i) * 0.618034);
    vec2 spread = vec2(cos(angle), sin(angle)) * (3.2 / ${(TILE * GRID).toFixed(1)});
    float open = 0.5 * (texture(uDomeMap, uvz + vec3(spread, 0.0)) + texture(uDomeMap, uvz - vec3(spread, 0.0)));
    vec3 tint = mix(vec3(0.82, 0.88, 1.18), vec3(1.02, 0.96, 1.0), clamp(key * 1.25, 0.0, 1.0));
    light += tint * (facing * weight * open);
  }
  light /= total;
  // Light bounced off the warm floor and walls fills what the dome can't reach.
  vec3 bounce = mix(vec3(0.27, 0.18, 0.17), vec3(0.13, 0.115, 0.15), clamp(normal.y * 0.5 + 0.5, 0.0, 1.0));
  bounce += vec3(0.10, 0.045, 0.01) * exp(-max(position.y, 0.0) * 0.55) * (1.0 - max(normal.y, 0.0));
  return light * 0.56 + bounce;
}
`;

export function createLighting(renderer, scene) {
  const depth = new THREE.DepthTexture(TILE * GRID, TILE * GRID, THREE.UnsignedShortType);
  depth.compareFunction = THREE.LessEqualCompare;
  depth.minFilter = depth.magFilter = THREE.LinearFilter;
  const atlas = new THREE.WebGLRenderTarget(TILE * GRID, TILE * GRID, {
    depthTexture: depth,
    format: THREE.RedFormat,
    generateMipmaps: false,
  });
  atlas.scissorTest = true;

  const directions = domeDirections();
  const rows = [];
  for (let i = 0; i < DOME_SAMPLES * 3; i++) rows.push(new THREE.Vector4());
  const uniforms = { uDomeMap: { value: depth }, uDomeRows: { value: rows } };
  const occluder = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  const camera = new THREE.OrthographicCamera();
  camera.layers.set(OCCLUDER_LAYER);

  // Low sun from the left: it shines through the window and over the wall.
  const sun = new THREE.DirectionalLight(0xffc078, 7.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0012;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const beam = createSunbeam(scene, sun, renderSolids);

  // A fixed pool keeps the shader from being recompiled when lamps come and go.
  const lamps = [];
  for (let i = 0; i < 4; i++) {
    const lamp = new THREE.PointLight(0xffa04a, 0, 6, 1.6);
    scene.add(lamp);
    lamps.push(lamp);
  }

  // Warm glow the window spreads through the middle of the room.
  const warmth = new THREE.PointLight(0xffb870, 6, 11, 1.5);
  scene.add(warmth);

  const box = new THREE.Box3();
  const corner = new THREE.Vector3();
  const view = new THREE.Matrix4();
  let pending = 0;
  let cursor = 0;

  // Draws everything solid with a plain material, for its depth alone.
  function withOccluders(draw) {
    const background = scene.background;
    const sunDue = renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate = false;
    scene.background = null;
    scene.overrideMaterial = occluder;
    draw();
    scene.overrideMaterial = null;
    scene.background = background;
    renderer.setRenderTarget(null);
    renderer.shadowMap.needsUpdate = sunDue;
  }

  function renderSolids(target, viewCamera) {
    const mask = viewCamera.layers.mask;
    viewCamera.layers.set(OCCLUDER_LAYER);
    withOccluders(() => {
      renderer.setRenderTarget(target);
      renderer.render(scene, viewCamera);
    });
    viewCamera.layers.mask = mask;
  }

  function fitCamera(direction) {
    camera.position.copy(direction).multiplyScalar(30).add(box.getCenter(corner));
    camera.up.set(0, 1, 0);
    if (Math.abs(direction.y) > 0.98) camera.up.set(0, 0, 1);
    camera.lookAt(box.getCenter(corner));
    camera.updateMatrixWorld();
    view.copy(camera.matrixWorld).invert();
    const min = new THREE.Vector3(Infinity, Infinity, Infinity);
    const max = min.clone().negate();
    for (let i = 0; i < 8; i++) {
      corner.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z);
      corner.applyMatrix4(view);
      min.min(corner);
      max.max(corner);
    }
    camera.left = min.x - 0.1;
    camera.right = max.x + 0.1;
    camera.bottom = min.y - 0.1;
    camera.top = max.y + 0.1;
    camera.near = -max.z - 0.5;
    camera.far = -min.z + 0.5;
    camera.updateProjectionMatrix();
  }

  function drawTile(i) {
    fitCamera(directions[i]);
    const tx = i % GRID;
    const ty = Math.floor(i / GRID);
    atlas.viewport.set(tx * TILE, ty * TILE, TILE, TILE);
    atlas.scissor.copy(atlas.viewport);
    renderer.setRenderTarget(atlas);
    renderer.render(scene, camera);
    // clip space -> tile inside the atlas
    const toTile = new THREE.Matrix4().set(
      0.5 / GRID, 0, 0, (tx + 0.5) / GRID,
      0, 0.5 / GRID, 0, (ty + 0.5) / GRID,
      0, 0, 0.5, 0.5,
      0, 0, 0, 1
    );
    const e = toTile.multiply(camera.projectionMatrix).multiply(view).elements;
    for (let row = 0; row < 3; row++) rows[i * 3 + row].set(e[row], e[row + 4], e[row + 8], e[row + 12]);
  }

  return {
    // Marks the lighting as outdated; it is redrawn by update().
    invalidate(bounds) {
      if (bounds) box.copy(bounds);
      pending = DOME_SAMPLES;
      beam.invalidate();
      renderer.shadowMap.needsUpdate = true;
    },
    // Redraws up to `budget` dome shadow maps. True while work was done.
    update(budget = DOME_SAMPLES) {
      if (!pending) return false;
      withOccluders(() => {
        for (let n = 0; n < budget && pending; n++, pending--) {
          drawTile(cursor);
          cursor = (cursor + 1) % DOME_SAMPLES;
        }
      });
      return true;
    },
    aimSun(size, windowZ) {
      warmth.position.set(3.4, 3.4, windowZ - 0.4);
      sun.target.position.set(size / 2, 1, size / 2);
      sun.position.copy(sun.target.position).addScaledVector(SUN_DIRECTION, -18);
      beam.aim(windowZ, SUN_DIRECTION);
      const c = sun.shadow.camera;
      const reach = size * 0.85 + 1;
      c.left = c.bottom = -reach;
      c.right = c.top = reach;
      c.near = 0.5;
      c.far = 38;
      c.updateProjectionMatrix();
    },
    // sources: [{ position: Vector3, color, power, reach }]
    setLamps(sources) {
      lamps.forEach((lamp, i) => {
        const s = sources[i];
        lamp.intensity = s ? s.power : 0;
        lamp.userData.power = lamp.intensity;
        if (!s) return;
        lamp.position.copy(s.position);
        lamp.color.set(s.color);
        lamp.distance = s.reach;
      });
    },
    animateBeam(time, canvas, viewCamera) {
      beam.update(time, canvas, viewCamera);
    },
    flicker(time) {
      lamps.forEach((lamp, i) => {
        lamp.intensity = (lamp.userData.power || 0) * (1 + 0.035 * Math.sin(time * 2.1 + i * 2) + 0.02 * Math.sin(time * 5.3 + i));
      });
    },
    // Material for baked models. Each call has its own highlight colour but
    // they all share one compiled program.
    createMaterial() {
      const glow = { value: new THREE.Color(0, 0, 0) };
      const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, shadowSide: THREE.FrontSide });
      material.userData.glow = glow.value;
      material.customProgramCacheKey = () => "room-surface";
      material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, uniforms, { uGlow: glow });
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", `#include <common>
attribute vec3 surface;
varying vec3 vRoomPosition;
varying vec3 vRoomNormal;
varying vec3 vSurface;`)
          .replace("#include <project_vertex>", `#include <project_vertex>
vRoomPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;
vRoomNormal = mat3(modelMatrix) * objectNormal;
vSurface = surface;`);
        shader.fragmentShader = shader.fragmentShader
          .replace("#include <common>", "#include <common>\n" + AMBIENT_PARS)
          .replace("#include <color_fragment>", `#include <color_fragment>
float mottle = roomNoise(vRoomPosition * 2.3) * 0.6 + roomNoise(vRoomPosition * 7.0) * 0.4;
diffuseColor.rgb *= 0.95 + 0.10 * mottle;
vec3 roomNormal = normalize(vRoomNormal);
if (vSurface.z < -0.5) {
  roomNormal = tileSurface(vRoomPosition, roomNormal, vSurface.z < -1.5, diffuseColor.rgb);
}`)
          .replace("#include <normal_fragment_maps>", "normal = normalize((viewMatrix * vec4(roomNormal, 0.0)).xyz);")
          .replace("#include <roughnessmap_fragment>", "float roughnessFactor = vSurface.x;")
          .replace("#include <emissivemap_fragment>", `totalEmissiveRadiance += diffuseColor.rgb * vSurface.y;
{
  float rim = pow(1.0 - clamp(dot(normalize(vViewPosition), normalize(vNormal)), 0.0, 1.0), 2.5);
  totalEmissiveRadiance += uGlow * (0.18 + rim);
}`)
          .replace("#include <lights_fragment_end>", `irradiance += PI * roomAmbient(vRoomPosition, roomNormal);
#include <lights_fragment_end>`);
      };
      return material;
    },
    dispose() {
      beam.dispose();
      atlas.dispose();
      depth.dispose();
      occluder.dispose();
      sun.dispose();
    },
  };
}
