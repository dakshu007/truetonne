import { checkLead, type Lead } from "@/lib/lead";
import { answerAgent } from "@/lib/webmcp";

/** GitHub Pages has no server, so from there a sign-up goes straight to this address. */
const PAGES = process.env.PAGES === "1";
const DIRECT = process.env.NEXT_PUBLIC_LEAD_URL ?? "";

async function post(lead: Lead) {
  if (!PAGES) {
    return fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(lead),
    });
  }
  const { website, ...details } = lead;
  // A robot filled the hidden field. Say yes and drop it.
  if (website) return new Response();
  // Sent as plain text. For JSON, browsers first ask permission in a way a Google Sheet can't answer.
  return fetch(DIRECT, { method: "POST", body: JSON.stringify({ ...details, at: new Date().toISOString() }) });
}

/** The sign-up form. Returns a way to fill in the HS code from the check on the first screen. */
export function setUpForm(): (code: string) => void {
  const form = document.querySelector<HTMLFormElement>("#lead");
  if (!form) return () => {};
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | null;
  const button = form.querySelector<HTMLButtonElement>("button[type=submit]")!;
  const problem = form.querySelector<HTMLElement>("[role=alert]")!;
  const elsewhere = form.querySelector<HTMLElement>("[data-elsewhere]");

  function mark(name: string, message: string) {
    const input = field(name)!;
    const note = form!.querySelector<HTMLElement>(`#${input.id}-error`)!;
    note.textContent = message;
    note.hidden = !message;
    if (message) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", note.id);
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
  }

  function fail(message: string) {
    problem.textContent = message;
    if (elsewhere) elsewhere.hidden = false;
    return message;
  }

  async function send(): Promise<string> {
    const { lead, errors } = checkLead(Object.fromEntries(new FormData(form!)));
    for (const name of ["name", "phone", "company", "code"] as const) mark(name, errors[name] ?? "");
    const first = Object.keys(errors)[0];
    if (first) {
      field(first)?.focus();
      return `Not sent. ${Object.values(errors).join(" ")}`;
    }
    if (PAGES && !DIRECT) return fail("Sign-ups aren't open yet, so nothing was sent.");

    problem.textContent = "";
    button.disabled = true;
    const label = button.textContent;
    button.textContent = "Sending";
    try {
      const reply = await post(lead);
      if (!reply.ok) throw new Error(String(reply.status));
      const done = document.querySelector<HTMLTemplateElement>("#lead-done")!.content.cloneNode(true) as DocumentFragment;
      const card = done.firstElementChild as HTMLElement;
      form!.replaceWith(done);
      card.focus();
      return "Sent. TrueTonne will reply on WhatsApp.";
    } catch {
      button.disabled = false;
      button.textContent = label;
      return fail("Your details didn't go through. Check your connection and try again.");
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    answerAgent(event, send());
  });
  // A corrected field drops its error straight away.
  form.addEventListener("input", (event) => {
    const input = event.target as HTMLInputElement;
    if (input.getAttribute("aria-invalid")) mark(input.name, "");
  });

  return (code) => {
    const input = field("code");
    if (input) input.value = code;
  };
}
