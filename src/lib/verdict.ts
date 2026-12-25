import { withMarkUp, type Lookup } from "./cbam";

export type VerdictIcon = "flame" | "calendar" | "clear" | "help";

export type Verdict = {
  icon: VerdictIcon;
  title: string;
  text: string;
  link?: { href: string; label: string };
};

/** Keeps a code on one line. */
const whole = (code: string) => code.replaceAll(" ", "\u00a0");

const READY = { href: "#start", label: "Get your number ready" };

/** Turns a lookup into the words on the answer card. */
export function describe(r: Lookup): Verdict {
  // The last two digits differ between India and the EU, so a partial match only trusts six.
  const code = whole(r.status.endsWith("part") ? r.code.slice(0, 7) : r.code);
  const listed = r.listed.map(whole);
  const name = r.name ? `${r.name}. ` : "";
  switch (r.status) {
    case "short":
      return {
        icon: "help",
        title: "Type at least 4 digits",
        text: "You'll find the HS code on your shipping bill or invoice.",
      };
    case "now":
    case "now-part": {
      const [low, high] = (r.base ?? [0, 0]).map((v) => withMarkUp(v, 2027).toFixed(2));
      const range = low === high ? low : `${low} to ${high}`;
      const part = r.status === "now-part";
      return {
        icon: "flame",
        title: part ? `Part of ${code} is taxed today` : `${code} is taxed today`,
        text:
          name +
          (part ? "Some goods under this code are left out, so ask your buyer for the full EU code. " : "") +
          (r.base
            ? `Without your data, Europe counts ${range} tonnes of CO2 for every tonne you ship in 2027.`
            : "Your buyer needs your emissions number."),
        link: { href: "#cost", label: "See what that costs" },
      };
    }
    case "next":
      return {
        icon: "calendar",
        title: `${code} joins in January 2028`,
        text: `${r.name}${r.only ? ", if made of steel or aluminium" : ""}. The list is agreed and waiting for a final vote.`,
        link: READY,
      };
    case "next-part":
      return {
        icon: "calendar",
        title: `Part of ${code} joins in January 2028`,
        text:
          name +
          (listed.length === 1
            ? `The EU code on the list is ${listed[0]}. `
            : listed.length <= 4
              ? `The EU codes on the list are ${listed.slice(0, -1).join(", ")} and ${listed.at(-1)}. `
              : `${listed.length} EU codes under this number are on the list. `) +
          "Ask your buyer which one they use.",
        link: READY,
      };
    case "other":
      return {
        icon: "flame",
        title: `${code} is taxed today`,
        text: "It falls under CBAM, but TrueTonne only covers steel and aluminium goods for now.",
      };
    default:
      return {
        icon: "clear",
        title: `${code} is not on either list`,
        text: "No CBAM today, and it isn't on the 2028 list. Europe reviews the list every year.",
      };
  }
}
