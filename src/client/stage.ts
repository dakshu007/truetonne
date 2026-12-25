import { createCoilScene, type CoilScene } from "./coil-scene";

/**
 * Swaps the picture of the coil for the live 3D one and rolls it as the page scrolls.
 * It draws only when something changed, so it costs nothing while the page is still.
 */
export function mountStage(box: HTMLElement) {
  const roomy = matchMedia("(min-width: 1180px)");
  let canvas = box.querySelector("canvas")!;
  let scene: CoilScene | null = null;
  let frame = 0;
  let visible = true;
  let started = false;

  const goal = { scroll: 0, x: 0, y: 0 };
  const now = { scroll: 0, x: 0, y: 0 };

  const measure = () => {
    // 0 at the top of the page, 1 when the coil has scrolled out of view.
    const reach = box.getBoundingClientRect().bottom + scrollY - 76;
    goal.scroll = Math.min(1, Math.max(0, scrollY / Math.max(1, reach)));
  };

  const paint = () => {
    scene?.set(now.scroll, now.x, now.y);
    scene?.render();
  };

  const step = () => {
    frame = 0;
    if (!scene || !visible) return;
    let moving = false;
    for (const key of ["scroll", "x", "y"] as const) {
      const left = goal[key] - now[key];
      if (Math.abs(left) > 0.0006) {
        now[key] += left * (key === "scroll" ? 0.2 : 0.07);
        moving = true;
      } else now[key] = goal[key];
    }
    paint();
    if (moving) ask();
  };
  const ask = () => {
    if (!frame) frame = requestAnimationFrame(step);
  };

  const size = () => {
    const sharp = Math.min(devicePixelRatio || 1, roomy.matches ? 2 : 1.75);
    scene?.resize(box.clientWidth, box.clientHeight, sharp);
    measure();
    if (!started) {
      // The first frame has to match the picture it replaces.
      now.scroll = goal.scroll;
      started = true;
    }
    paint();
    ask();
  };

  const build = () => {
    if (scene) {
      // Turning a tablet changes the view, and a fresh canvas is the clean way to start over.
      scene.dispose();
      const fresh = canvas.cloneNode() as HTMLCanvasElement;
      canvas.replaceWith(fresh);
      canvas = fresh;
    }
    const current = canvas;
    scene = createCoilScene(current, roomy.matches ? "wide" : "tall");
    current.addEventListener("webglcontextlost", () => {
      if (current !== canvas) return;
      // The phone needed its memory back. Show the picture again.
      scene = null;
      box.dataset.live = "false";
    });
    size();
    box.dataset.live = "true";
  };

  build();

  new ResizeObserver(size).observe(box);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      measure();
      ask();
    }
  }).observe(box);
  addEventListener(
    "scroll",
    () => {
      measure();
      ask();
    },
    { passive: true },
  );
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      goal.x = (e.clientX / innerWidth) * 2 - 1;
      goal.y = (e.clientY / innerHeight) * 2 - 1;
      ask();
    },
    { passive: true },
  );
  roomy.addEventListener("change", build);
}
