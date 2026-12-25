import { Menu, X } from "lucide-react";
import { at, site } from "@/config/site";
import { Mark } from "./Mark";

export const LINKS = [
  { href: at("/#how"), label: "How it works" },
  { href: at("/#cost"), label: "Calculator" },
  { href: at("/#dates"), label: "Dates" },
  { href: at("/#price"), label: "Price" },
  { href: at("/#questions"), label: "Questions" },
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
          <a className="brand" href={at("/")} aria-label={`${site.name} home`}>
            <Mark />
            {site.name}
          </a>
          <nav className="top-links" aria-label="Main">
            {links}
          </nav>
          <a className="btn btn-small" href={at("/#start")}>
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
        <a className="btn" href={at("/#start")}>
          Get your first report
        </a>
      </div>
    </>
  );
}
