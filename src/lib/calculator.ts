import { PRODUCTS, SAMPLE, extraCost, type Year } from "./cbam";
import { formatEuro, formatNumber } from "./format";

export const TONNES = [10, 25, 50, 75, 100, 150, 200, 300, 400, 500, 750, 1000, 1500, 2000, 3000, 5000];
export const REAL = { min: 0.5, max: 5, step: 0.05 };

export type Inputs = { product: string; size: number; year: Year; real: number };

/** Where the "real number" slider starts for each metal. */
export const START_REAL = { steel: SAMPLE.real, aluminium: 1.9 };

export const START: Inputs = {
  product: "bolts",
  size: TONNES.indexOf(1000),
  year: SAMPLE.year,
  real: START_REAL.steel,
};

const HELP = {
  steel: "Tonnes of CO2 for each tonne you ship. Not sure yet? Leave it at our sample factory's 2.75.",
  aluminium:
    "Tonnes of CO2 for each tonne you ship. Not sure yet? Europe's own base figure for Indian primary aluminium is 1.87.",
};

/** Every number and sentence the calculator shows. Used on the server and in the browser. */
export function calculate({ product, size, year, real }: Inputs) {
  const item = PRODUCTS.find((p) => p.id === product) ?? PRODUCTS[0];
  const tonnes = TONNES[size];
  const cost = extraCost(item.base, year, real, tonnes);
  const top = Math.max(cost.assumed, real);
  return {
    metal: item.metal,
    rupees: cost.rupees,
    tonnes: formatNumber(tonnes),
    real: `${real.toFixed(2)} t`,
    assumed: `${cost.assumed.toFixed(2)} t`,
    help: HELP[item.metal],
    line:
      cost.perTonne > 0
        ? `That's ${formatEuro(cost.perTonne)} on every tonne your buyers bring in during ${year}.`
        : "At this number the default works out cheaper, so your buyer would use it.",
    bars: { assumed: cost.assumed / top, real: real / top },
    sliders: {
      tonnes: `${((size / (TONNES.length - 1)) * 100).toFixed(1)}%`,
      real: `${(((real - REAL.min) / (REAL.max - REAL.min)) * 100).toFixed(1)}%`,
    },
  };
}
