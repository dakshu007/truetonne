import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { analytics } from "@/config/analytics";
import { at, seo, site } from "@/config/site";
import "@/styles/base.css";
import "@/styles/top.css";
import "@/styles/story.css";
import "@/styles/sections.css";

/** Layout for the "not found" page and for the app you build in this folder. The website itself is in src/pages. */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: seo.title, template: `%s | ${site.name}` },
  description: seo.description,
  icons: {
    icon: [
      { url: at("/favicon.ico"), sizes: "32x32" },
      { url: at("/icon.svg"), type: "image/svg+xml" },
    ],
    apple: at("/apple-icon.png"),
  },
  openGraph: { siteName: site.name, locale: "en_IN", images: ["/og.jpg"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip" href="#main">
          Skip to the page
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {analytics.trim() && <div hidden dangerouslySetInnerHTML={{ __html: analytics }} />}
      </body>
    </html>
  );
}
