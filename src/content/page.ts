import { CARBON_PRICE, SAMPLE, extraCost, withMarkUp } from "@/lib/cbam";
import { formatEuro, formatTonnes } from "@/lib/format";
import { site } from "@/config/site";

const rupees = (n: number) => `₹${new Intl.NumberFormat("en-IN").format(n)}`;

export const prices = {
  firstReport: rupees(site.price.firstReport),
  yearly: rupees(site.price.yearly),
};

const gap = extraCost(SAMPLE.base, SAMPLE.year, SAMPLE.real, 1);

/** Numbers for the sample factory, worked out from the same rules as the calculator. */
export const sample = {
  assumed: formatTonnes(gap.assumed),
  real: formatTonnes(SAMPLE.real),
  steel: formatTonnes(SAMPLE.steel),
  fuel: formatTonnes(SAMPLE.fuel),
  times: (gap.assumed / SAMPLE.real).toFixed(1),
  share: SAMPLE.real / gap.assumed,
  perTonne: formatEuro(gap.perTonne),
  carbonPrice: `€${CARBON_PRICE.eur}`,
};

export const dates = [
  {
    when: "1 January 2026",
    iso: "2026-01-01",
    title: "The tax began",
    text: "It covers basic steel and aluminium goods, including bolts, pipes and fittings.",
    markUp: "10%",
    past: true,
  },
  {
    when: "1 January 2027",
    iso: "2027-01-01",
    title: "Defaults get costlier",
    text: "The mark-up on every default value goes from 10% to 20%.",
    markUp: "20%",
  },
  {
    when: "1 February 2027",
    iso: "2027-02-01",
    title: "Your buyers start paying",
    text: "Certificates for everything they imported in 2026 go on sale.",
    markUp: "20%",
  },
  {
    when: "30 September 2027",
    iso: "2027-09-30",
    title: "First yearly declaration",
    text: "Buyers must declare their 2026 imports. They'll need your number before this.",
    markUp: "20%",
  },
  {
    when: "1 January 2028",
    iso: "2028-01-01",
    title: "417 more products join",
    text: "Castings, springs, pumps, motors and vehicle parts are on the list. It was agreed in December 2026 and still needs a final vote.",
    markUp: "30%",
  },
];

const boltDefault = formatTonnes(withMarkUp(SAMPLE.base, 2027));

/** Short, direct answers. The same text feeds the page, the FAQ schema and llms-full.txt. */
export const questions = [
  {
    q: "What is CBAM?",
    a: "CBAM is Europe's carbon tax on imports. Since 1 January 2026 it applies to iron and steel, aluminium, cement, fertilisers, hydrogen and electricity. The European buyer pays it, based on the emissions of the goods it buys from you.",
  },
  {
    q: "Who pays, me or my buyer?",
    a: "Your buyer pays. But the bill depends on your data, so it comes back to you as a lower price, or as an order that goes to a supplier with a proven number.",
  },
  {
    q: "What is a CBAM default value?",
    a: `It's the number Europe uses when a supplier can't prove its own. It is set for each product and country, and a mark-up is added: 10% for 2026, 20% for 2027 and 30% from 2028. For bolts from India (HS 7318 15) that makes ${boltDefault} tonnes of CO2 per tonne in 2027.`,
  },
  {
    q: "Which products join in 2028?",
    a: "417 more product codes made mainly of steel or aluminium. They include castings, springs, wire rope, pumps, electric motors, transformers, vehicle parts and metal furniture. EU negotiators agreed on the list on 1 December 2026. Parliament and Council still have to adopt it formally.",
  },
  {
    q: "What papers do I need?",
    a: "Your steel or aluminium purchase bills, mill test certificates, fuel bills and production records. For products that join in 2028, only the steel and aluminium inside them will count, so supplier papers matter most.",
  },
  {
    q: "Does my electricity bill count?",
    a: "Not today, if you make steel or aluminium goods. Only direct emissions are charged for these, such as fuel burned in a furnace and the emissions of the metal you buy.",
  },
  {
    q: "Do I still need a verifier?",
    a: "Yes. A buyer can only use your real number after an accredited verifier has checked it. TrueTonne prepares the file for them. The verifier's fee is separate.",
  },
  {
    q: "Are small shipments exempt?",
    a: "A European buyer who imports 50 tonnes or less of CBAM goods in a year is exempt. That counts all their suppliers together, so ask them for their total, not only your share.",
  },
  {
    q: "Can I get the cost refunded?",
    a: "Perhaps. India's TRACE scheme refunds up to 95% of listed export certification costs for micro and small firms, and up to 80% for medium firms, with a limit of ₹50 lakh a year. The commerce minister has said CBAM costs will be supported. Check the current DGFT list before you spend.",
  },
];

export const sources = [
  {
    label: "European Commission: how CBAM works",
    href: "https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en",
  },
  {
    label: "European Commission: official certificate prices",
    href: "https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism/price-cbam-certificates_en",
  },
  {
    label: "Regulation (EU) 2025/2621: default values by country",
    href: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202502621",
  },
  {
    label: "European Parliament: the deal on 417 products",
    href: "https://www.europarl.europa.eu/pdfs/news/expert/2026/12/press_release/20261125IPR49090/20261125IPR49090_en.pdf",
  },
  {
    label: "Agreed text with the 2028 product list",
    href: "https://redmapl3.europarl.europa.eu/RedmapFront/media/reds_iTrInag/ENVI-AG-798807/ENVI-AG-798807_en.pdf",
  },
  {
    label: "DGFT: export schemes, including TRACE",
    href: "https://www.dgft.gov.in/",
  },
];
