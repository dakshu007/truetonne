import type { ReactNode } from "react";
import { analytics } from "@/config/analytics";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** Header, footer and the analytics slot around a page in src/pages. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to the page
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      {analytics.trim() && <template id="analytics" dangerouslySetInnerHTML={{ __html: analytics }} />}
    </>
  );
}
