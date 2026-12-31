import {
  AnimationMixer,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  LoopOnce,
  type Mesh as AnyMesh,
  Mesh,
  MeshBasicMaterial,
  type MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShadowMaterial,
  SRGBColorSpace,
  type Texture,
  VSMShadowMap,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import type { Mood, Point } from "./Mascot";

// The logo's character in 3D, live on a canvas: the light, the ground's
// shadow, and the moods animated in Blender (the names are the file's own).
// This module carries three.js: Mascot.tsx loads it apart, once the page is
// there.

const MODEL = "/mascot/mascot.glb";

// played once, then back to rest
const ONCE: Mood[] = ["Coucou", "Saut", "Surprise"];

// The frame, in the model's units (its body is 2 wide): wide enough for the
// shadow, tall enough for the jump. The same numbers place the canvas around
// the character in styles.css (.mascot-view).
const VIEW = { width: 6, height: 5.2, below: 0.75 };
const GROUND = -1.287;
const DISTANCE = 16.941;
const TILT = 0.3;

export type Stage = {
  play: (mood: Mood) => void;
  look: (at: Point | null) => void;
  dispose: () => void;
};

function reflections(renderer: WebGLRenderer): Texture {
  const room = new Scene();
  room.background = new Color(0.34, 0.36, 0.36);
  const panel = (w: number, h: number, color: string, power: number, at: [number, number, number]) => {
    const m = new Mesh(
      new PlaneGeometry(w, h),
      new MeshBasicMaterial({ color: new Color(color).multiplyScalar(power), side: DoubleSide }),
    );
    m.position.set(...at);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  panel(7, 4, "#fff6e6", 5, [3, 7, 4]);
  panel(2.2, 6, "#e8fbff", 3, [-8, 2, 3]);
  panel(9, 1.2, "#ffffff", 2.4, [1, 1.5, 10]);
  panel(14, 14, "#c9b795", 0.5, [0, -7, 0]);
  const pmrem = new PMREMGenerator(renderer);
  const { texture } = pmrem.fromScene(room, 0.02);
  pmrem.dispose();
  return texture;
}

// the sun stands on the side it faces, so its shadow falls behind it
function light(target: Group, side: number) {
  const sky = new HemisphereLight("#fffdf9", new Color(0.52, 0.405, 0.255), 2.62);
  const sun = new DirectionalLight("#fff6ea", 1.2);
  sun.position.set(3.8 * side, 5.4, 6.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 1, far: 18 });
  sun.shadow.radius = 16;
  sun.shadow.blurSamples = 25;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  target.add(sky, sun, sun.target);
}

// the soft dark patch under the belly
function contactShadow() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(128, 128, 8, 128, 128, 128);
  g.addColorStop(0, "rgba(60,70,48,.5)");
  g.addColorStop(0.45, "rgba(60,70,48,.24)");
  g.addColorStop(1, "rgba(60,70,48,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  const patch = new Mesh(
    new PlaneGeometry(3.3, 2),
    new MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  patch.rotation.x = -Math.PI / 2;
  patch.position.y = GROUND + 0.002;
  return patch;
}

const clamp = (v: number, max: number) => Math.min(max, Math.max(-max, v));

/** Loads the character and brings it to life on the canvas; null when `signal` was aborted meanwhile. */
export async function mountStage(
  canvas: HTMLCanvasElement,
  { mood, turn, signal }: { mood: Mood; turn: number; signal: AbortSignal },
): Promise<Stage | null> {
  const { scene: character, animations } = await new GLTFLoader().loadAsync(MODEL);
  if (signal.aborted) return null;

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = VSMShadowMap;

  const scene = new Scene();
  const tray = new Group();
  const table = new Group();
  tray.rotation.x = TILT;
  table.rotation.y = turn;
  tray.add(table);
  scene.add(tray);
  light(tray, turn < 0 ? -1 : 1);

  const camera = new PerspectiveCamera(
    (2 * Math.atan(VIEW.height / 2 / DISTANCE) * 180) / Math.PI,
    VIEW.width / VIEW.height,
    1,
    60,
  );
  camera.position.set(0, GROUND - VIEW.below + VIEW.height / 2, DISTANCE);

  const glass = reflections(renderer);
  const glowing: MeshBasicMaterial[] = [];
  character.traverse((o) => {
    const mesh = o as AnyMesh;
    if (!mesh.isMesh) return;
    const material = mesh.material as MeshStandardMaterial;
    mesh.castShadow = mesh.receiveShadow = material.name.startsWith("Pierre");
    if (material.name === "Verre") material.envMap = glass;
    if (/gemme|Halo/.test(material.name)) glowing.push(mesh.material as MeshBasicMaterial);
  });
  character.position.y = GROUND;
  table.add(character);
  const root = character.getObjectByName("Mascotte_Azerit")!;
  const glow = character.getObjectByName("Lueur")!;
  const halo = character.getObjectByName("Halo") as Mesh<PlaneGeometry, MeshBasicMaterial>;
  const eyes = ["Oeil_gauche", "Oeil_droit"].map((name) => character.getObjectByName(name)!);

  const ground = new Mesh(new PlaneGeometry(14, 14), new ShadowMaterial({ color: "#4a4f38", opacity: 0.18 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = GROUND;
  ground.receiveShadow = true;
  tray.add(ground);
  const patch = contactShadow();
  table.add(patch);

  const mixer = new AnimationMixer(character);
  const actions = Object.fromEntries(animations.map((clip) => [clip.name, mixer.clipAction(clip)]));
  for (const name of ONCE) {
    actions[name].setLoop(LoopOnce, 1);
    actions[name].clampWhenFinished = true;
  }
  let current: Mood | null = null;
  const play = (next: Mood) => {
    if (next === current && !ONCE.includes(next)) return;
    const action = actions[next].reset().setEffectiveWeight(1).play();
    if (current && current !== next) {
      actions[current].fadeOut(0.25);
      action.fadeIn(0.25);
    }
    current = next;
  };
  mixer.addEventListener("finished", ({ action }) => {
    if (current && action === actions[current]) play("Repos");
  });

  // where it looks: the eyes slide in the gem and the body turns a little
  const want = { x: 0, y: 0, turn };
  const now = { x: 0, y: 0 };
  const look = (at: Point | null) => {
    if (!at) {
      Object.assign(want, { x: 0, y: 0, turn });
      return;
    }
    const box = canvas.getBoundingClientRect();
    const unit = box.width / VIEW.width;
    const dx = (at.x - (box.left + box.width / 2)) / unit;
    const dy = (box.bottom - (VIEW.below + 1.3) * unit - at.y) / unit;
    Object.assign(want, { x: clamp(dx * 0.05, 0.17), y: clamp(dy * 0.05, 0.13), turn: clamp(dx * 0.11, 0.55) });
  };

  let last = 0;
  const frame = (time: number) => {
    const dt = last ? Math.min(0.05, (time - last) / 1000) : 0;
    last = time;
    // the clip writes the eyes' place only when it changes: take our shift
    // off before it runs, put the new one on after
    for (const eye of eyes) eye.position.set(eye.position.x - now.x, eye.position.y - now.y, eye.position.z);
    mixer.update(dt);
    const k = 1 - Math.exp(-9 * dt);
    now.x += (want.x - now.x) * k;
    now.y += (want.y - now.y) * k;
    for (const eye of eyes) eye.position.set(eye.position.x + now.x, eye.position.y + now.y, eye.position.z);
    table.rotation.y += (want.turn - table.rotation.y) * k * 0.6;
    // Blender keeps the gem's colour and the halo's strength in two scales
    for (const m of glowing) m.color.setRGB(glow.scale.x, glow.scale.z, glow.scale.y);
    halo.material.opacity = halo.scale.z;
    const height = Math.max(0, root.position.y);
    patch.material.opacity = 1 / (1 + 1.8 * height);
    patch.scale.setScalar(1 - 0.22 * Math.min(1, height));
    renderer.render(scene, camera);
  };

  const resize = () => renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  resize();
  play(mood);
  frame(performance.now());

  // nothing is drawn while it is out of view
  const views = new IntersectionObserver(([entry]) => {
    last = 0;
    renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
  });
  views.observe(canvas);

  return {
    play,
    look,
    dispose() {
      renderer.setAnimationLoop(null);
      sizes.disconnect();
      views.disconnect();
      renderer.dispose();
    },
  };
}
