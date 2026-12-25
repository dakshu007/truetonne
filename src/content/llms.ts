import { site } from "@/config/site";
import { CARBON_PRICE, PRODUCTS, SAMPLE, withMarkUp } from "@/lib/cbam";
import { dates, prices, questions, sample, sources } from "./page";

const link = (label: string, path: string, note: string) => `- [${label}](${site.url}${path}): ${note}`;

/** Short guide for AI tools, served at /llms.txt. Built from the same content as the page. */
export function llmsShort() {
  return `# ${site.name}

> ${site.name} is CBAM software for Indian exporters of steel and aluminium goods. Exporters send steel bills, mill certificates and fuel bills on WhatsApp. ${site.name} turns them into the emissions report their European buyer needs under the EU Carbon Border Adjustment Mechanism (CBAM). It is in early access.

Key facts, last checked on ${site.checkedOn}:

- CBAM is the EU's carbon tax on imports. It has applied to iron and steel, aluminium, cement, fertilisers, hydrogen and electricity since 1 January 2026.
- If a supplier has no verified data, the EU uses a default value for the product and country, plus a mark-up of 10% in 2026, 20% in 2027 and 30% from 2028.
- For threaded bolts from India (HS ${SAMPLE.code}) the default is ${SAMPLE.base} tonnes of CO2e per tonne, or ${sample.assumed} with the 2027 mark-up.
- EU buyers must file their first yearly CBAM declaration by 30 September 2027.
- 417 more steel and aluminium product codes are due to join on 1 January 2028. The deal of 1 December 2026 still needs formal adoption.
- The official certificate price for ${CARBON_PRICE.period} is €${CARBON_PRICE.eur} per tonne of CO2e.

## Tools on the page

${link("HS code check", "/#check", "shows if an HS code is taxed under CBAM today, joins in January 2028, or is not listed")}
${link("CBAM cost calculator", "/#cost", "estimates the extra carbon cost when an Indian exporter has no verified data")}

## Read more

${link("How it works", "/#how", "from steel bills to the buyer's report in three steps")}
${link("CBAM dates for exporters", "/#dates", "what changes between 2026 and 2028")}
${link("Covered products", "/#products", "goods taxed today and goods that join in 2028")}
${link("Price", "/#price", `first report ${prices.firstReport}, whole factory ${prices.yearly} a year`)}
${link("Questions exporters ask", "/#questions", "short answers on default values, papers, verifiers and refunds")}
${link("Full text for AI tools", "/llms-full.txt", "everything on the page as Markdown")}

## Sources

${sources.map((s) => `- [${s.label}](${s.href})`).join("\n")}
`;
}

/** The whole page as Markdown, served at /llms-full.txt. */
export function llmsFull() {
  const rows = PRODUCTS.map(
    (p) =>
      `| ${p.label} | ${p.code} | ${p.base.toFixed(2)} | ${withMarkUp(p.base, 2026).toFixed(2)} | ${withMarkUp(p.base, 2027).toFixed(2)} | ${withMarkUp(p.base, 2028).toFixed(2)} |`,
  ).join("\n");
  return `${llmsShort().split("## Tools on the page")[0].trim()}

## What a default value costs

Sample factory making threaded bolts. The EU default for 2027 is ${sample.assumed} tonnes of CO2 per tonne. The factory's real number is ${sample.real}: ${sample.steel} from the steel it buys and ${sample.fuel} from furnace gas. At €${CARBON_PRICE.eur} the gap costs the buyer about ${sample.perTonne} on every tonne.

## EU default values for goods made in India

Tonnes of CO2e per tonne of product, from Implementing Regulation (EU) 2025/2621.

| Product | HS code | Base | 2026 | 2027 | 2028 |
| --- | --- | --- | --- | --- | --- |
${rows}

## How ${site.name} works

1. Send what you already have. Steel bills, mill certificates and fuel bills, on WhatsApp. Photos are fine.
2. ${site.name} finds the real number. It reads each bill, matches each batch to its mill, and asks suppliers for missing figures.
3. The buyer gets the report. An accredited verifier checks it, and the buyer uses the real number instead of the default.

## Dates

${dates.map((d) => `- ${d.when}: ${d.title}. ${d.text} Mark-up ${d.markUp}.`).join("\n")}

## Price

- First report, one product: ${prices.firstReport}
- Whole factory, one year: ${prices.yearly}
- The accredited verifier's fee is separate.

## Questions exporters ask

${questions.map((x) => `### ${x.q}\n\n${x.a}`).join("\n\n")}

## Sources

${sources.map((s) => `- [${s.label}](${s.href})`).join("\n")}

This is general information, not legal or tax advice. ${site.name} is independent of the EU and the Government of India.
`;
}
