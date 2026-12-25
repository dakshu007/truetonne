import {
  BackSide,
  BoxGeometry,
  CanvasTexture,
  ClampToEdgeWrapping,
  Color,
  CircleGeometry,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  NoColorSpace,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  RepeatWrapping,
  RingGeometry,
  Scene,
  SRGBColorSpace,
  SphereGeometry,
  WebGLRenderer,
} from "three";

/**
 * A steel coil that unrolls as the page scrolls.
 * Its colours are the real heat tints of steel: straw, bronze, plum and blue.
 * The strip starts hot at the coil and cools towards the reader.
 */

const RADIUS = 1.55;
const BORE = 0.6;
const HALF = 1.02;
const THICK = 0.045;
const STRIP = 22;

export type FrameName = "wide" | "tall";

type Frame = {
  w: number;
  h: number;
  fov: number;
  eye: [number, number, number];
  look: [number, number, number];
  /** Which corner stays put when the picture is cropped, 0 to 1. */
  ax: number;
  ay: number;
};

/** Must match the poster images in /public, so the swap from picture to 3D is invisible. */
export const FRAMES: Record<FrameName, Frame> = {
  wide: {
    w: 1600,
    h: 1000,
    fov: 27,
    eye: [-5.4, 3.35, 10.2],
    look: [-2.55, 1.82, 0],
    ax: 1,
    ay: 1,
  },
  tall: {
    w: 800,
    h: 800,
    fov: 27,
    eye: [-5.6, 4.35, 10.4],
    look: [-1.42, 1.02, 0],
    ax: 1,
    ay: 1,
    },
};

function canvas(w: number, h: number) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  return [el, el.getContext("2d")!] as const;
}

/** Repeatable noise, so the poster and the live scene are the same coil. */
function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Heat tint along the strip. Left is plain steel on the coil, right is cooled blue. */
function tintTexture(cooled: boolean) {
  const [el, g] = canvas(1024, 8);
  const fill = g.createLinearGradient(0, 0, 1024, 0);
  const hot: [number, string][] = [
    [0, "#d9dde4"],
    [0.07, "#ecd28a"],
    [0.16, "#f2b431"],
    [0.26, "#e2861a"],
    [0.36, "#c24d1a"],
    [0.45, "#962a52"],
    [0.53, "#66299b"],
    [0.62, "#2f38c9"],
    [0.73, "#1261db"],
    [0.86, "#2b8cee"],
    [1, "#82c0f6"],
  ];
  const cool: [number, string][] = [
    [0, "#d9dde4"],
    [0.1, "#b9d6f4"],
    [0.24, "#5aa6f0"],
    [0.42, "#1f74dc"],
    [0.62, "#1258d0"],
    [0.82, "#1f74dc"],
    [1, "#6fb4f4"],
  ];
  const stops = cooled ? cool : hot;
  for (const [at, color] of stops) fill.addColorStop(at, color);
  g.fillStyle = fill;
  g.fillRect(0, 0, 1024, 8);
  const map = new CanvasTexture(el);
  map.colorSpace = SRGBColorSpace;
  map.wrapS = map.wrapT = ClampToEdgeWrapping;
  return map;
}

/** Round of the coil: bare steel, warmed underneath by the hot strip it mirrors. */
function wrapTexture(cooled: boolean) {
  const [el, g] = canvas(1024, 8);
  const fill = g.createLinearGradient(0, 0, 1024, 0);
  const hot: [number, string][] = [
    [0, "#f4c65a"],
    [0.12, "#ecdcb0"],
    [0.24, "#dfe3ea"],
    [0.66, "#dfe3ea"],
    [0.76, "#e9ddc3"],
    [0.85, "#f0bd62"],
    [0.93, "#db7f35"],
    [1, "#b5502c"],
  ];
  const cool: [number, string][] = [
    [0, "#b9d6f4"],
    [0.2, "#dfe3ea"],
    [0.66, "#dfe3ea"],
    [0.82, "#8fc0f2"],
    [1, "#1f74dc"],
  ];
  const stops = cooled ? cool : hot;
  for (const [at, color] of stops) fill.addColorStop(at, color);
  g.fillStyle = fill;
  g.fillRect(0, 0, 1024, 8);
  const map = new CanvasTexture(el);
  map.colorSpace = SRGBColorSpace;
  map.wrapS = map.wrapT = ClampToEdgeWrapping;
  return map;
}

/** Shade where the round of the coil meets the strip. */
function creaseTexture(cooled: boolean) {
  const [el, g] = canvas(256, 8);
  const fill = g.createLinearGradient(0, 0, 256, 0);
  const shade = cooled ? "8,20,66" : "58,22,10";
  fill.addColorStop(0, `rgba(${shade},0)`);
  fill.addColorStop(0.55, `rgba(${shade},0.16)`);
  fill.addColorStop(0.88, `rgba(${shade},0.62)`);
  fill.addColorStop(1, `rgba(${shade},0.9)`);
  g.fillStyle = fill;
  g.fillRect(0, 0, 256, 8);
  const map = new CanvasTexture(el);
  map.colorSpace = SRGBColorSpace;
  return map;
}

/** Fine rolling lines, used as roughness. */
function brushedTexture() {
  const [el, g] = canvas(256, 512);
  const rnd = random(7);
  g.fillStyle = "#8f8f8f";
  g.fillRect(0, 0, 256, 512);
  for (let y = 0; y < 512; y++) {
    const v = 118 + rnd() * 70;
    g.fillStyle = `rgba(${v},${v},${v},0.75)`;
    g.fillRect(0, y, 256, 1);
  }
  const map = new CanvasTexture(el);
  map.colorSpace = NoColorSpace;
  map.wrapS = map.wrapT = RepeatWrapping;
  return map;
}

/** The wound edge of the coil: hundreds of layers, each catching light a little differently. */
function layerTextures(cooled: boolean) {
  const w = 1024;
  const h = 1024;
  const [color, c] = canvas(w, h);
  const [rough, r] = canvas(w, h);
  const rnd = random(23);
  const layers = 118;
  const step = h / layers;
  c.fillStyle = "#c9ced6";
  c.fillRect(0, 0, w, h);
  r.fillStyle = "#777";
  r.fillRect(0, 0, w, h);
  // One value per layer. Shading runs from one layer's value to the next as it goes
  // round, so the spiral has no seam where the texture joins.
  const light = Array.from({ length: layers + 3 }, () => 168 + rnd() * 78);
  const dull = Array.from({ length: layers + 3 }, () => 74 + rnd() * 84);
  const gap = Array.from({ length: layers + 3 }, () => 0.28 + rnd() * 0.5);
  const slope = (g: CanvasRenderingContext2D, y: number) => {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(w, y + step);
    g.lineTo(w, y + step * 2 + 0.6);
    g.lineTo(0, y + step + 0.6);
    g.closePath();
  };
  const run = (g: CanvasRenderingContext2D, from: string, to: string) => {
    const fill = g.createLinearGradient(0, 0, w, 0);
    fill.addColorStop(0, from);
    fill.addColorStop(1, to);
    return fill;
  };
  for (let i = -1; i <= layers; i++) {
    const y = i * step;
    const n = i + 1;
    // The outer turns still hold some heat.
    const heat = Math.max(0, 1 - i / (layers * 0.42)) ** 1.6;
    const tone = (v: number) =>
      cooled
        ? `rgb(${v - heat * 104},${v - 2 - heat * 40},${v + 4 + heat * 12})`
        : `rgb(${v + heat * 14},${v - 2 - heat * 22},${v - 7 - heat * 92})`;
    slope(c, y);
    c.fillStyle = run(c, tone(light[n]), tone(light[n + 1]));
    c.fill();
    c.lineWidth = 1.7;
    c.strokeStyle = run(c, `rgba(20,26,50,${gap[n]})`, `rgba(20,26,50,${gap[n + 1]})`);
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(w, y + step);
    c.stroke();
    const k = (v: number) => `rgb(${v},${v},${v})`;
    slope(r, y);
    r.fillStyle = run(r, k(dull[n]), k(dull[n + 1]));
    r.fill();
  }
  const map = new CanvasTexture(color);
  map.colorSpace = SRGBColorSpace;
  const roughness = new CanvasTexture(rough);
  roughness.colorSpace = NoColorSpace;
  for (const t of [map, roughness]) {
    t.wrapS = RepeatWrapping;
    t.wrapT = ClampToEdgeWrapping;
    t.anisotropy = 8;
  }
  return { map, roughness };
}

function shadowTexture() {
  const [el, g] = canvas(256, 256);
  const fill = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  fill.addColorStop(0, "rgba(14,26,69,0.62)");
  fill.addColorStop(0.45, "rgba(14,26,69,0.24)");
  fill.addColorStop(1, "rgba(14,26,69,0)");
  g.fillStyle = fill;
  g.fillRect(0, 0, 256, 256);
  return new CanvasTexture(el);
}

/** Mills print a number on every strip. Ours is the carbon number. */
function printTexture(name: FrameName) {
  const [el, g] = canvas(2048, 256);
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-ui").trim();
  g.font = `600 128px ${family || "Arial, sans-serif"}`;
  g.textBaseline = "middle";
  g.fillStyle = "#ffffff";
  g.fillText(name === "wide" ? "2.75 t CO2 per tonne" : "2.75 t CO2", 1000, 132, 1030);
  // Ink-jet dots, like the markings on real strip.
  g.globalCompositeOperation = "destination-in";
  const [dot, d] = canvas(8, 8);
  d.fillStyle = "#000";
  d.beginPath();
  d.arc(4, 4, 3.75, 0, Math.PI * 2);
  d.fill();
  g.fillStyle = g.createPattern(dot, "repeat")!;
  g.fillRect(0, 0, 2048, 256);
  const map = new CanvasTexture(el);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  map.minFilter = LinearMipmapLinearFilter;
  map.magFilter = LinearFilter;
  return map;
}

/** A small photo studio, only used for reflections. */
function studio(renderer: WebGLRenderer) {
  const room = new Scene();
  const [el, g] = canvas(16, 256);
  const fill = g.createLinearGradient(0, 0, 0, 256);
  fill.addColorStop(0, "#ffffff");
  fill.addColorStop(0.36, "#d5dae4");
  fill.addColorStop(0.5, "#9aa2b4");
  fill.addColorStop(0.6, "#c9ced9");
  fill.addColorStop(1, "#eef0f5");
  g.fillStyle = fill;
  g.fillRect(0, 0, 16, 256);
  const map = new CanvasTexture(el);
  map.colorSpace = SRGBColorSpace;
  room.add(new Mesh(new SphereGeometry(40, 32, 24), new MeshBasicMaterial({ map, side: BackSide })));
  const panel = (
    w: number,
    h: number,
    x: number,
    y: number,
    z: number,
    level: number,
    tint = "#ffffff",
  ) => {
    const m = new Mesh(
      new PlaneGeometry(w, h),
      new MeshBasicMaterial({ color: new Color(tint).multiplyScalar(level), side: DoubleSide }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 1, 0);
    room.add(m);
  };
  // Back wall. The strip and the round of the coil mirror this part of the room.
  panel(7, 9, -17, 6, -17, 2.7);
  panel(2.2, 14, -8.6, 5, -20, 0.05, "#1a2a66");
  panel(5.2, 14, -2.4, 6, -21, 3);
  panel(1.6, 14, 3.4, 5, -20, 0.05, "#1a2a66");
  panel(6, 14, 10.5, 6, -19, 2.7);
  panel(44, 18, -4, -11.4, -19, 0.62, "#4a5a94");
  // Above, behind the camera and to the side.
  panel(18, 7, -3, 17, 2, 4.8);
  panel(8, 5, 9, 1.5, 17, 3.4);
  panel(3, 12, -9, 4, 17, 0.08, "#1a2a66");
  panel(5, 10, -20, 5, 5, 2.6);
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(room, 0.008).texture;
  pmrem.dispose();
  return env;
}

export type CoilScene = {
  resize: (width: number, height: number, dpr: number) => void;
  set: (progress: number, px: number, py: number) => void;
  render: () => void;
  dispose: () => void;
};

export function createCoilScene(
  target: HTMLCanvasElement,
  name: FrameName,
  cooled = false,
): CoilScene {
  const frame = FRAMES[name];
  const renderer = new WebGLRenderer({
    canvas: target,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0xffffff, 0);
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.02;

  const scene = new Scene();
  scene.environment = studio(renderer);
  const camera = new PerspectiveCamera(frame.fov, frame.w / frame.h, 0.1, 80);

  const tint = tintTexture(cooled);
  const brushed = brushedTexture();

  // Strip lying on the floor.
  const stripTint = tint.clone();
  const stripBrush = brushed.clone();
  stripBrush.repeat.set(6, 3);
  const steel = new MeshPhysicalMaterial({
    metalness: 1,
    roughness: 0.34,
    map: stripTint,
    roughnessMap: stripBrush,
    envMapIntensity: 0.5,
  });
  const strip = new Mesh(new BoxGeometry(1, THICK, HALF * 2, 1, 1, 1), steel);
  strip.position.y = THICK / 2;
  scene.add(strip);
  // A thin glaze of the same tint. Seen at a low angle, bare metal turns white; this keeps the colour.
  const glaze = new Mesh(
    new PlaneGeometry(1, HALF * 2),
    new MeshBasicMaterial({ map: stripTint, transparent: true, opacity: 0.46, depthWrite: false }),
  );
  glaze.rotation.x = -Math.PI / 2;
  glaze.position.y = THICK + 0.001;
  glaze.renderOrder = 1;
  scene.add(glaze);

  // The coil itself.
  const coil = new Group();
  scene.add(coil);
  const wrapTint = wrapTexture(cooled);
  const wrapBrush = brushed.clone();
  wrapBrush.repeat.set(3, 3);
  wrapBrush.rotation = 0;
  const wrap = new MeshPhysicalMaterial({
    metalness: 1,
    roughness: 0.3,
    map: wrapTint,
    roughnessMap: wrapBrush,
    envMapIntensity: 1.45,
  });
  const outer = new Mesh(new CylinderGeometry(RADIUS, RADIUS, HALF * 2, 160, 1, true), wrap);
  outer.rotation.x = Math.PI / 2;
  coil.add(outer);

  const layers = layerTextures(cooled);
  const edge = new MeshPhysicalMaterial({
    metalness: 1,
    roughness: 0.66,
    map: layers.map,
    roughnessMap: layers.roughness,
    envMapIntensity: 1.02,
    anisotropy: 0.85,
  });
  const ring = new RingGeometry(BORE, RADIUS, 200, 1);
  // Polar mapping: u goes round the coil, v goes from the bore to the outside.
  const pos = ring.attributes.position;
  const uv = ring.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const seg = i % 201;
    const r = Math.hypot(pos.getX(i), pos.getY(i));
    uv.setXY(i, seg / 200, (r - BORE) / (RADIUS - BORE));
  }
  const face = new Mesh(ring, edge);
  face.position.z = HALF;
  const spin = new Group();
  spin.add(face);
  coil.add(spin);

  const bore = new Mesh(
    new CylinderGeometry(BORE, BORE, HALF * 2, 96, 1, true),
    new MeshStandardMaterial({
      metalness: 1,
      roughness: 0.42,
      color: "#6a7390",
      side: BackSide,
      envMapIntensity: 0.42,
    }),
  );
  bore.rotation.x = Math.PI / 2;
  coil.add(bore);
  const back = new Mesh(new CircleGeometry(BORE, 64), new MeshBasicMaterial({ color: "#1b2444" }));
  back.position.z = -HALF;
  coil.add(back);

  const key = new DirectionalLight("#ffffff", 2.6);
  key.position.set(-3, 7, 9);
  scene.add(key);

  // Soft contact shadows.
  const shade = shadowTexture();
  const shadowMat = new MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false });
  const under = new Mesh(new PlaneGeometry(1, 1), shadowMat);
  under.rotation.x = -Math.PI / 2;
  under.position.y = 0.001;
  under.renderOrder = -2;
  scene.add(under);
  const along = new Mesh(new PlaneGeometry(1, 1), shadowMat);
  along.rotation.x = -Math.PI / 2;
  along.renderOrder = -1;
  scene.add(along);
  const crease = creaseTexture(cooled);
  const onStrip = new Mesh(
    new PlaneGeometry(1, 1),
    new MeshBasicMaterial({ map: crease, transparent: true, depthWrite: false }),
  );
  onStrip.rotation.x = -Math.PI / 2;
  onStrip.position.y = THICK + 0.003;
  onStrip.renderOrder = 2;
  scene.add(onStrip);

  const ink = new Mesh(
    new PlaneGeometry(5.4, 1.1),
    new MeshBasicMaterial({ map: printTexture(name), transparent: true, depthWrite: false, opacity: 0.94 }),
  );
  ink.rotation.x = -Math.PI / 2;
  if (name === "wide") ink.position.set(-5.5, THICK + 0.005, 0.42);
  else ink.position.set(-4.16, THICK + 0.005, 0.42);
  ink.renderOrder = 3;
  scene.add(ink);

  let progress = 0;
  let px = 0;
  let py = 0;

  function place() {
    const travel = progress * 5.2;
    // Rolling uses up strip, so the coil gets a little smaller as it goes.
    const radius = Math.sqrt(RADIUS * RADIUS - (travel * 0.05) / Math.PI);
    const scale = radius / RADIUS;
    coil.position.set(travel, radius + THICK * 0.5, 0);
    coil.scale.set(scale, scale, 1);
    spin.rotation.z = -travel / radius;

    const length = STRIP + travel;
    strip.scale.x = glaze.scale.x = length;
    strip.position.x = glaze.position.x = travel - length / 2;
    // Colour depends on the distance behind the coil: hot at the coil, cooled further back.
    const spread = 8.6;
    const start = 0.17;
    stripTint.repeat.x = -length / spread;
    stripTint.offset.x = start + length / spread;
    under.scale.set(radius * 3.1, HALF * 3.1, 1);
    under.position.x = travel + 0.1;
    along.scale.set(length * 1.05, HALF * 2.75, 1);
    along.position.set(travel - length * 0.3, 0.0005, 0.16);
    onStrip.scale.set(radius * 0.92, HALF * 2, 1);
    onStrip.position.x = travel - radius * 0.46;

    const [ex, ey, ez] = frame.eye;
    const [lx, ly, lz] = frame.look;
    const drift = progress * 1.9;
    camera.position.set(ex + px * 0.42 + drift, ey - py * 0.3 + progress * 0.5, ez - progress * 0.6);
    camera.lookAt(lx + px * 0.08 + drift, ly - progress * 0.35, lz);
  }

  return {
    resize(width, height, dpr) {
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      // Same crop as object-fit: cover on the poster.
      const s = Math.max(width / frame.w, height / frame.h);
      const fw = frame.w * s;
      const fh = frame.h * s;
      camera.setViewOffset(fw, fh, (fw - width) * frame.ax, (fh - height) * frame.ay, width, height);
    },
    set(p, x, y) {
      progress = p;
      px = x;
      py = y;
    },
    render() {
      place();
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((o) => {
        if (o instanceof Mesh) {
          o.geometry.dispose();
          for (const m of [o.material].flat()) m.dispose();
        }
      });
      for (const t of [tint, brushed, stripTint, stripBrush, wrapTint, wrapBrush, shade, crease]) t.dispose();
      layers.map.dispose();
      layers.roughness.dispose();
      scene.environment?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
