import { at, site } from "@/config/site";
import { sources } from "@/content/page";
import { LINKS } from "./Header";
import { Mark } from "./Mark";

export function Footer() {
  const { email, whatsapp } = site.contact;
  const checked = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(site.checkedOn),
  );
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <a className="brand" href={at("/")} aria-label={`${site.name} home`}>
            <Mark />
            {site.name}
          </a>
          <p>CBAM software for Indian exporters of steel and aluminium goods.</p>
          {email && (
            <p>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          )}
          {whatsapp && (
            <p>
              <a href={`https://wa.me/${whatsapp}`}>WhatsApp +{whatsapp}</a>
            </p>
          )}
        </div>
        <div>
          <h2>Where our facts come from</h2>
          <ul>
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} rel="noopener">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2>On this site</h2>
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href={at("/privacy")}>Privacy</a>
            </li>
          </ul>
        </nav>
        <div className="foot-legal">
          <p>
            Facts last checked on <time dateTime={site.checkedOn}>{checked}</time>. This page is general information,
            not legal or tax advice.
          </p>
          <p>{site.name} is an independent product. It is not run or approved by the EU or the Government of India.</p>
        </div>
      </div>
    </footer>
  );
}
