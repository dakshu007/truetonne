import { Head, Html, Main, NextScript } from "next/document";
import { at } from "@/config/site";
import assets from "@/generated/assets.json";

/**
 * Lower sections wait to be laid out until the visitor does something (see base.css).
 * On a reload, a step back or a link to a section, lay them out at once so the scroll position holds.
 */
const wakeEarly =
  "if(location.hash||performance.getEntriesByType('navigation')[0]?.type!=='navigate')document.documentElement.classList.add('awake')";

/** Wraps the landing page. The styles sit inside the page, so the first paint needs one request. */
export default function Document() {
  return (
    <Html lang="en-IN">
      <Head>
        {["google-sans-v1", "poppins-v1"].map((file) => (
          <link
            key={file}
            rel="preload"
            href={at(`/fonts/${file}.woff2`)}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
        <style dangerouslySetInnerHTML={{ __html: assets.css }} />
        <script dangerouslySetInnerHTML={{ __html: wakeEarly }} />
        <script type="module" src={at(assets.script)} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
