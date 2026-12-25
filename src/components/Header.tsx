import { Menu, X } from "lucide-react";
import { site } from "@/config/site";
import { Mark } from "./Mark";

export const LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#cost", label: "Calculator" },
  { href: "/#dates", label: "Dates" },
  { href: "/#price", label: "Price" },
  { href: "/#questions", label: "Questions" },
];

const links = LINKS.map((l) => (
  <a key={l.href} href={l.href}>
    {l.label}
  </a>
));

export function Header() {
  return (
    <>
      <header className="top">
        <div className="wrap top-row">
          <a className="brand" href="/" aria-label={`${site.name} home`}>
            <Mark />
            {site.name}
          </a>
          <nav className="top-links" aria-label="Main">
            {links}
          </nav>
          <a className="btn btn-small" href="/#start">
            <span>
              Get <span className="roomy">your first </span>report
            </span>
          </a>
          <button className="menu-btn" type="button" popoverTarget="menu" aria-label="Open menu">
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="menu" popover="auto" className="menu" role="dialog" aria-label="Menu">
        <div className="menu-head">
          <span className="brand">
            <Mark />
            {site.name}
          </span>
          <button
            className="menu-btn"
            type="button"
            popoverTarget="menu"
            popoverTargetAction="hide"
            aria-label="Close menu"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Sections">{links}</nav>
        <a className="btn" href="/#start">
          Get your first report
        </a>
      </div>
    </>
  );
}
