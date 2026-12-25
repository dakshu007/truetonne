import { DEFAULTS, FUTURE } from "./cbam-codes";

/** Official certificate price, in euro per tonne of CO2e. Update when a new one is published. */
export const CARBON_PRICE = { eur: 82.32, period: "July to September 2026" };

/** European Central Bank reference rate. */
export const RUPEES_PER_EURO = { rate: 99.35, date: "24 December 2026" };

export const YEARS = [2026, 2027, 2028] as const;
export type Year = (typeof YEARS)[number];

/** Added on top of every default value. It stays at 30% after 2028. */
export const MARK_UP: Record<Year, number> = { 2026: 0.1, 2027: 0.2, 2028: 0.3 };

/** The sample factory used across the page. Not a real customer. */
export const SAMPLE = {
  product: "Threaded bolts",
  code: "7318 15",
  base: 5.72,
  steel: 2.6,
  fuel: 0.15,
  real: 2.75,
  year: 2027 as Year,
};

export type Product = {
  id: string;
  label: string;
  code: string;
  base: number;
  metal: "steel" | "aluminium";
};

/** Choices in the calculator. `base` is the EU default for India before the mark-up. */
export const PRODUCTS: Product[] = [
  { id: "bolts", label: "Bolts and screws", code: "7318 15", base: 5.72, metal: "steel" },
  { id: "nuts", label: "Nuts", code: "7318 16", base: 5.14, metal: "steel" },
  { id: "forgings", label: "Forged and other steel parts", code: "7326", base: 4.91, metal: "steel" },
  { id: "pipes", label: "Pipes and tubes", code: "7306 30", base: 4.32, metal: "steel" },
  { id: "fittings", label: "Pipe fittings and flanges", code: "7307 91", base: 4.28, metal: "steel" },
  { id: "structures", label: "Steel structures", code: "7308", base: 5.93, metal: "steel" },
  { id: "bars", label: "Bars and rods", code: "7214", base: 4.27, metal: "steel" },
  { id: "coil", label: "Hot-rolled coil and plate", code: "7208", base: 4.28, metal: "steel" },
  { id: "profiles", label: "Aluminium profiles", code: "7604 21", base: 3.444, metal: "aluminium" },
  { id: "aluminium", label: "Other aluminium parts", code: "7616 91", base: 4.126, metal: "aluminium" },
];

export const withMarkUp = (base: number, year: Year) => base * (1 + MARK_UP[year]);

/**
 * Extra carbon cost when a buyer has to use the EU default instead of the real number.
 * The free allowance is treated as equal on both sides, so it drops out.
 */
export function extraCost(base: number, year: Year, real: number, tonnes: number) {
  const assumed = withMarkUp(base, year);
  const perTonne = Math.max(0, assumed - real) * CARBON_PRICE.eur;
  return { assumed, perTonne, euro: perTonne * tonnes, rupees: perTonne * tonnes * RUPEES_PER_EURO.rate };
}

/* ------------------------------------------------------------------ HS code lookup */

const NOW = (
  "260112 72 7301 7302 7303 7304 7305 7306 7307 7308 7309 7310 7311 7318 7326 " +
  "7601 7603 7604 7605 7606 7607 7608 7609 7610 7611 7612 7613 7614 7616"
).split(" ");

/** Left out of chapter 72: some ferro-alloys, and scrap. */
const NOT_NOW = "720221 720229 720230 720250 720270 720280 720291 720292 720293 720299 7204".split(" ");

/** Taxed too, but not steel or aluminium. */
const OTHER_SECTORS = "250700 2523 2716 280410 2808 2814 283421 3102 3105".split(" ");

const NEXT = FUTURE.trim()
  .split(/\s+/)
  .map((raw) => ({ code: raw.replace("x", ""), only: raw.startsWith("x") }));

const NAMES: Record<string, string> = Object.fromEntries(
  `2601 Iron ore pellets|7201 Pig iron|7202 Ferro-alloys|7203 Direct reduced iron|7205 Iron powder and granules|7206 Iron ingots|7207 Billets and slabs|7208 Hot-rolled coil and plate|7209 Cold-rolled sheet|7210 Coated steel sheet|7211 Narrow steel strip|7212 Coated steel strip|7213 Wire rod|7214 Steel bars and rods|7215 Cold-finished bars|7216 Angles, channels and beams|7217 Steel wire|7218 Stainless ingots and billets|7219 Stainless sheet and plate|7220 Stainless strip|7221 Stainless wire rod|7222 Stainless bars and sections|7223 Stainless wire|7224 Alloy steel ingots and billets|7225 Alloy steel sheet and plate|7226 Alloy steel strip|7227 Alloy steel wire rod|7228 Alloy steel bars and sections|7229 Alloy steel wire|7301 Sheet piling|7302 Rail track material|7303 Cast iron pipes|7304 Seamless pipes and tubes|7305 Large welded pipes|7306 Welded pipes and tubes|7307 Pipe fittings and flanges|7308 Steel structures|7309 Steel tanks|7310 Steel drums and cans|7311 Gas cylinders|7312 Wire rope and strand|7314 Wire mesh and fencing|7317 Nails and staples|7318 Screws, bolts, nuts and washers|7320 Springs|7321 Stoves and cookers|7323 Steel kitchenware|7325 Castings|7326 Forged and other steel parts|7415 Copper-headed steel nails|7601 Unwrought aluminium|7603 Aluminium powder|7604 Aluminium bars and profiles|7605 Aluminium wire|7606 Aluminium sheet and plate|7607 Aluminium foil|7608 Aluminium tubes|7609 Aluminium pipe fittings|7610 Aluminium structures|7611 Aluminium tanks|7612 Aluminium cans and drums|7613 Aluminium gas cylinders|7614 Aluminium strand and cable|7615 Aluminium kitchenware|7616 Other aluminium parts|8202 Hand saws and blades|8302 Hinges, castors and fittings|8309 Caps, lids and closures|8402 Steam boilers|8403 Heating boilers|8406 Steam turbines|8407 Petrol engines|8408 Diesel engines|8410 Hydraulic turbine parts|8411 Gas turbines|8413 Pumps|8414 Cooker hoods|8415 Air conditioners|8416 Furnace burners|8417 Industrial furnaces|8418 Fridges and freezers|8419 Heaters and heat exchangers|8420 Rolling machine cylinders|8421 Filters and purifiers|8422 Dishwashers|8424 Sprayers and blasting machines|8425 Winches and jacks|8426 Cranes|8427 Forklifts|8428 Lifts and conveyors|8430 Earth-moving machines|8431 Parts for cranes and earth movers|8432 Farm machines|8450 Washing machines|8451 Drying machines|8454 Foundry machines|8464 Stone-working machines|8474 Crushers and mixers|8479 Other machines|8480 Moulds|8483 Shafts, gears and pulleys|8487 Machine parts|8501 Electric motors and generators|8502 Generating sets|8503 Motor and generator parts|8504 Transformers and converters|8508 Vacuum cleaners|8515 Welding machines|8516 Electric heaters and ovens|8544 Insulated wire and cable|8607 Railway parts|8704 Goods vehicles|8706 Vehicle chassis|8707 Vehicle bodies|8708 Vehicle parts|8716 Trailers and parts|9018 Medical instruments|9027 Measuring instruments|9401 Metal-frame seats|9403 Metal furniture|9406 Prefabricated buildings`
    .split("|")
    .map((row) => [row.slice(0, 4), row.slice(5)]),
);

export type Lookup = {
  status: "short" | "now" | "now-part" | "next" | "next-part" | "other" | "none";
  code: string;
  name: string;
  /** Only goods made of steel or aluminium under this code. */
  only: boolean;
  /** Lowest and highest EU default for India, before the mark-up. */
  base: [number, number] | null;
  /** Full codes on the list, when only part of what was typed is covered. */
  listed: string[];
  product: string | null;
};

/** 73181500 becomes "7318 15 00". */
export function spaced(code: string) {
  const d = code.replace(/\D/g, "").slice(0, 8);
  return [d.slice(0, 4), d.slice(4, 6), d.slice(6, 8)].filter(Boolean).join(" ");
}

function defaultFor(code: string): [number, number] | null {
  const hits: number[] = [];
  for (const [values, codes] of DEFAULTS) {
    for (const c of codes.split(" ")) if (code.startsWith(c) || c.startsWith(code)) hits.push(...values);
  }
  return hits.length ? [Math.min(...hits), Math.max(...hits)] : null;
}

export function lookup(input: string): Lookup {
  const digits = input.replace(/\D/g, "").slice(0, 8);
  // India and the EU share the first six digits. The last two are national.
  const six = digits.slice(0, 6);
  const heading = digits.slice(0, 4);
  const result: Lookup = {
    status: "none",
    code: spaced(digits),
    name: NAMES[heading] ?? "",
    only: false,
    base: null,
    listed: [],
    product: null,
  };
  if (digits.length < 4) return { ...result, status: "short" };

  const starts = (list: string[]) => list.some((c) => six.startsWith(c));
  const holds = (list: string[]) => list.some((c) => c.startsWith(six));

  if (starts(NOW) && !starts(NOT_NOW)) {
    const match =
      PRODUCTS.find((p) => six.startsWith(p.code.replace(/\s/g, ""))) ??
      PRODUCTS.find((p) => p.code.slice(0, 4) === heading);
    return {
      ...result,
      status: holds(NOT_NOW) ? "now-part" : "now",
      base: defaultFor(six),
      product: match?.id ?? null,
    };
  }
  if (holds(NOW)) return { ...result, status: "now-part", base: defaultFor(six) };

  const near = NEXT.filter((n) => six.startsWith(n.code.slice(0, 6)) || n.code.startsWith(six));
  if (near.length) {
    const whole = near.some((n) => {
      const full = n.code.length === 8 && n.code.endsWith("00") ? n.code.slice(0, 6) : n.code;
      return full.length <= 6 && six.startsWith(full);
    });
    return {
      ...result,
      status: whole ? "next" : "next-part",
      only: near.every((n) => n.only),
      listed: whole ? [] : [...new Set(near.map((n) => spaced(n.code)))],
    };
  }
  if (starts(OTHER_SECTORS) || holds(OTHER_SECTORS)) return { ...result, status: "other" };
  return result;
}
