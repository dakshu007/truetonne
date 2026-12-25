import { lookup, spaced } from "@/lib/cbam";
import { describe } from "@/lib/verdict";
import { answerAgent } from "@/lib/webmcp";

type Found = { code: string; product: string | null };

/** The HS code check on the first screen. */
export function setUpCheck(onFound: (found: Found) => void) {
  const form = document.querySelector<HTMLFormElement>("#check");
  const input = form?.querySelector("input");
  const card = form?.querySelector<HTMLElement>(".verdict");
  const icons = form?.querySelector("template");
  if (!form || !input || !card || !icons) return;
  const chips = [...form.querySelectorAll<HTMLButtonElement>("[data-code]")];

  const make = (tag: string, text: string, className = "") => {
    const el = document.createElement(tag);
    el.textContent = text;
    if (className) el.className = className;
    return el;
  };

  function run(typed: string) {
    const found = lookup(typed);
    const said = describe(found);
    if (found.status !== "short") {
      input!.value = found.code;
      onFound({ code: found.code, product: found.product });
    }
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.code === found.code)));

    const icon = icons!.content.querySelector(`[data-icon="${said.icon}"]`)?.firstElementChild;
    const parts: Node[] = [];
    if (icon) parts.push(icon.cloneNode(true));
    parts.push(make("strong", said.title), make("p", said.text));
    if (said.link) {
      const link = make("a", said.link.label, "link") as HTMLAnchorElement;
      link.href = said.link.href;
      const arrow = icons!.content.querySelector('[data-icon="arrow"]')?.firstElementChild;
      if (arrow) link.append(arrow.cloneNode(true));
      parts.push(link);
    }
    card!.dataset.status = found.status;
    card!.replaceChildren(...parts);

    // Bring the answer into view if it opened below the edge of the screen.
    if (card!.getBoundingClientRect().bottom > innerHeight - 16) {
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      card!.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
    }
    return `${said.title}. ${said.text}`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    // Closes the on-screen keyboard, so the answer isn't hidden behind it.
    if (matchMedia("(pointer: coarse)").matches) input.blur();
    answerAgent(event, run(input.value));
  });
  chips.forEach((c) => c.addEventListener("click", () => run(c.dataset.code!)));
  input.addEventListener("input", () => {
    const clean = input.value.replace(/[^\d\s.]/g, "");
    if (clean !== input.value) input.value = clean;
  });
  input.addEventListener("change", () => (input.value = spaced(input.value)));
}
