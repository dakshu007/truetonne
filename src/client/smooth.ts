import Lenis from "lenis";

/** Smooth wheel scrolling on computers. Phones and tablets already scroll smoothly by themselves. */
export function smoothScroll() {
  new Lenis({ autoRaf: true, lerp: 0.12, anchors: true });
}
