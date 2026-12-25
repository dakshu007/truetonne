import { checkLead } from "@/lib/lead";
import { answerAgent } from "@/lib/webmcp";

const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";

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
    if (elsewhere) elsewhere.hidden = PREVIEW;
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
    if (PREVIEW) return fail("This is a preview, so nothing was sent. The form works once the site is live.");

    problem.textContent = "";
    button.disabled = true;
    const label = button.textContent;
    button.textContent = "Sending";
    try {
      const reply = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(lead),
      });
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
