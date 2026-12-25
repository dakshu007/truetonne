/** Runs the embed code from src/config/analytics.ts. Safe to call more than once. */
export function startAnalytics() {
  const code = document.querySelector<HTMLTemplateElement>("#analytics");
  if (!code) return;
  code.remove();
  for (const node of [...code.content.children]) {
    if (node instanceof HTMLScriptElement) {
      // A copied script tag does not run, so make a fresh one with the same contents.
      const script = document.createElement("script");
      for (const { name, value } of node.attributes) script.setAttribute(name, value);
      script.textContent = node.textContent;
      document.head.append(script);
    } else {
      document.body.append(node);
    }
  }
}
