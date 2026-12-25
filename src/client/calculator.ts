import { calculate, START_REAL } from "@/lib/calculator";
import { formatRupees } from "@/lib/format";
import type { Year } from "@/lib/cbam";

/** Keeps the calculator's answer in step with its controls. Returns a way to pick the product. */
export function setUpCalculator(): (product: string) => void {
  const box = document.querySelector<HTMLElement>("#calculator");
  if (!box) return () => {};
  const get = <T extends HTMLElement>(id: string) => box.querySelector<T>(`#${id}`)!;

  const product = get<HTMLSelectElement>("product");
  const size = get<HTMLInputElement>("tonnes");
  const real = get<HTMLInputElement>("real");
  const sum = get("extra");
  const chosen: Record<"steel" | "aluminium", number> = { ...START_REAL };
  let metal: "steel" | "aluminium" = "steel";
  let shown = 0;
  let frame = 0;

  const read = () =>
    calculate({
      product: product.value,
      size: Number(size.value),
      year: Number(box.querySelector<HTMLInputElement>("[name=year]:checked")!.value) as Year,
      real: Number(real.value),
    });

  /** Runs the big number to its new value, so a change reads as movement. */
  function glide(target: number) {
    cancelAnimationFrame(frame);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      shown = target;
      sum.textContent = formatRupees(target);
      return;
    }
    const from = shown;
    const start = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - start) / 420));
      shown = from + (target - from) * (1 - (1 - k) ** 3);
      sum.textContent = formatRupees(shown);
      if (k < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  }

  function update() {
    let now = read();
    if (now.metal !== metal) {
      // Steel and aluminium start from very different numbers, so each keeps its own.
      metal = now.metal;
      real.value = String(chosen[metal]);
      now = read();
    }
    get("tonnes-out").textContent = now.tonnes;
    get("real-out").textContent = get("real-bar-out").textContent = now.real;
    get("assumed-out").textContent = now.assumed;
    get("extra-line").textContent = now.line;
    get("real-help").textContent = now.help;
    size.style.setProperty("--pos", now.sliders.tonnes);
    size.setAttribute("aria-valuetext", `${now.tonnes} tonnes`);
    real.style.setProperty("--pos", now.sliders.real);
    real.setAttribute("aria-valuetext", `${now.real} of CO2 per tonne`);
    get("assumed-bar").style.setProperty("--v", String(now.bars.assumed));
    get("real-bar").style.setProperty("--v", String(now.bars.real));
    glide(now.rupees);
  }

  shown = read().rupees;
  box.addEventListener("input", (e) => {
    if (e.target === real) chosen[metal] = Number(real.value);
    update();
  });

  return (id) => {
    if (!product.querySelector(`[value="${id}"]`)) return;
    product.value = id;
    update();
  };
}
