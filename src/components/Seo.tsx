import Head from "next/head";
import { at, seo, site } from "@/config/site";
import { pageSchema } from "@/content/schema";

type Props = { title?: string; description?: string; path?: string; schema?: boolean };

/** Title, description, sharing card, icons and structured data. */
export function Seo({ title = seo.title, description = seo.description, path = "/", schema }: Props) {
  const url = `${site.url}${path}`;
  const image = `${site.url}/og.jpg`;
  return (
    <Head>
      <meta key="viewport" name="viewport" content="width=device-width, initial-scale=1" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={[seo.focusKeyword, seo.primaryKeyword, ...seo.secondaryKeywords].join(", ")} />
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <link rel="canonical" href={url} />
      <link rel="alternate" type="text/markdown" href={at("/llms-full.txt")} title="This site as Markdown" />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="A steel coil and the words: Europe is guessing your carbon number. Prove the real one."
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      <meta name="theme-color" content="#ffffff" />
      <meta name="application-name" content={site.name} />
      <link rel="icon" href={at("/favicon.ico")} sizes="32x32" />
      <link rel="icon" href={at("/icon.svg")} type="image/svg+xml" />
      <link rel="apple-touch-icon" href={at("/apple-icon.png")} />
      <link rel="manifest" href={at("/manifest.webmanifest")} />
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema()).replace(/</g, "\\u003c") }}
        />
      )}
    </Head>
  );
}
