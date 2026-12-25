import { startAnalytics } from "./analytics";
import { setUpCalculator } from "./calculator";
import { setUpCheck } from "./check";
import { setUpForm } from "./form";

const useProduct = setUpCalculator();
const useCode = setUpForm();
setUpCheck((found) => {
  if (found.product) useProduct(found.product);
  useCode(found.code);
});

const menu = document.getElementById("menu");
menu?.addEventListener("click", (e) => {
  if ((e.target as Element).closest("a")) menu.hidePopover?.();
});

/**
 * Everything heavy waits for the visitor's first move, touch, key press or scroll:
 * the 3D coil, smooth scrolling and the layout of the lower sections.
 */
const SIGNS = ["pointermove", "pointerdown", "touchstart", "wheel", "scroll", "keydown"];

async function wake() {
  SIGNS.forEach((s) => removeEventListener(s, wake));
  document.documentElement.classList.add("awake");
  startAnalytics();

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (matchMedia("(pointer: fine)").matches) import("./smooth").then((m) => m.smoothScroll());

  // Phones on data saver or with very little memory keep the picture.
  const device = navigator as { connection?: { saveData?: boolean }; deviceMemory?: number };
  const box = document.querySelector<HTMLElement>(".hero .stage");
  if (!box || device.connection?.saveData || (device.deviceMemory ?? 8) < 3) return;
  try {
    (await import("./stage")).mountStage(box);
  } catch {
    // No WebGL here. The picture stays.
  }
}

SIGNS.forEach((s) => addEventListener(s, wake, { passive: true }));

// Links within the page glide. Arriving at a section from another page is instant.
const glide = () => document.documentElement.classList.add("glide");
addEventListener("pointerdown", glide, { once: true, passive: true });
addEventListener("keydown", glide, { once: true, passive: true });

// Visitors who only read the first screen still count.
addEventListener("load", () => setTimeout(startAnalytics, 4000));
