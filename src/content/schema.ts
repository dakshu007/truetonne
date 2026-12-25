import { seo, site } from "@/config/site";
import { questions } from "./page";

/** Structured data for search engines and AI answers. */
export function pageSchema() {
  const id = (name: string) => `${site.url}/#${name}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": id("organization"),
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon-512.png`,
        areaServed: "IN",
        knowsAbout: ["Carbon Border Adjustment Mechanism", "Embedded emissions", "Steel exports", "Aluminium exports"],
      },
      {
        "@type": "WebSite",
        "@id": id("website"),
        name: site.name,
        url: site.url,
        inLanguage: "en-IN",
        publisher: { "@id": id("organization") },
      },
      {
        "@type": "WebPage",
        "@id": id("webpage"),
        url: site.url,
        name: seo.title,
        description: seo.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": id("website") },
        about: { "@id": id("software") },
        dateModified: site.checkedOn,
        keywords: [seo.focusKeyword, seo.primaryKeyword, ...seo.secondaryKeywords].join(", "),
      },
      {
        "@type": "SoftwareApplication",
        "@id": id("software"),
        name: site.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, WhatsApp",
        description:
          "CBAM software for Indian exporters of steel and aluminium goods. It turns steel bills, mill certificates and fuel bills into an emissions report for the European buyer.",
        audience: { "@type": "BusinessAudience", audienceType: "Indian exporters of steel and aluminium goods" },
        provider: { "@id": id("organization") },
        offers: [
          {
            "@type": "Offer",
            name: "First report, one product",
            price: String(site.price.firstReport),
            priceCurrency: "INR",
          },
          {
            "@type": "Offer",
            name: "Whole factory, one year",
            price: String(site.price.yearly),
            priceCurrency: "INR",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": id("questions"),
        mainEntity: questions.map((x) => ({
          "@type": "Question",
          name: x.q,
          acceptedAnswer: { "@type": "Answer", text: x.a },
        })),
      },
    ],
  };
}
