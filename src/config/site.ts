/**
 * Everything you are likely to change lives here:
 * name, web address, contact details, prices and the SEO words.
 */

function siteUrl() {
  const own = process.env.NEXT_PUBLIC_SITE_URL;
  if (own) return own.replace(/\/+$/, "");
  // Vercel fills this in by itself, so the live address is right without any setup.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

/** The folder the site sits in: nothing on its own domain, "/truetonne" on GitHub Pages. */
const folder = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Wrap every address on this site in this, so it also works on GitHub Pages. */
export const at = (path: string) => folder + path;

export const site = {
  name: "TrueTonne",
  url: siteUrl(),
  /** Shown on the page and in the search schema. */
  checkedOn: "2026-12-25",
  contact: {
    /** Country code and number, digits only, for example "919800000000". Empty hides the WhatsApp link. */
    whatsapp: "",
    /** Empty hides the email link. */
    email: "",
  },
  /** In rupees. */
  price: {
    firstReport: 25000,
    yearly: 150000,
  },
};

export const seo = {
  /** Meta title. Keep it under 60 characters. */
  title: "CBAM Software for Indian Exporters | TrueTonne",
  /** Meta description. Keep it under 155 characters. */
  description:
    "CBAM software for Indian exporters. Check your HS code, see what missing data costs, and turn steel bills into the report your EU buyer needs.",
  focusKeyword: "CBAM software for Indian exporters",
  primaryKeyword: "CBAM software",
  secondaryKeywords: [
    "CBAM report for exporters",
    "CBAM HS code check",
    "CBAM calculator India",
    "CBAM default values India",
    "CBAM 2028 product list",
    "embedded emissions report",
    "CBAM compliance for steel exporters",
  ],
};
