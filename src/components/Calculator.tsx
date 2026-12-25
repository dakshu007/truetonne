import { ChevronDown } from "lucide-react";
import type { CSSProperties } from "react";
import { CARBON_PRICE, PRODUCTS, RUPEES_PER_EURO, YEARS } from "@/lib/cbam";
import { REAL, START, TONNES, calculate } from "@/lib/calculator";
import { formatRupees } from "@/lib/format";

const css = (vars: Record<string, string | number>) => vars as CSSProperties;

/** The calculator with its starting answer. src/client/calculator.ts keeps it up to date. */
export function Calculator() {
  const now = calculate(START);
  return (
    <div className="calc-grid" id="calculator">
      <div className="fields">
        <div className="field">
          <label htmlFor="product">What do you ship?</label>
          <div className="pick">
            <select id="product" name="product" defaultValue={START.product} autoComplete="off">
              {PRODUCTS.map((p) => (
                <option key={p.id} value={p.id}>
                  {`${p.label} (${p.code})`}
                </option>
              ))}
            </select>
            <ChevronDown size={22} aria-hidden="true" />
          </div>
        </div>

        <div className="field">
          <div className="field-line">
            <label htmlFor="tonnes">Tonnes to Europe in a year</label>
            <output id="tonnes-out" htmlFor="tonnes">
              {now.tonnes}
            </output>
          </div>
          <input
            id="tonnes"
            name="tonnes"
            className="slide"
            type="range"
            autoComplete="off"
            min={0}
            max={TONNES.length - 1}
            defaultValue={START.size}
            aria-valuetext={`${now.tonnes} tonnes`}
            style={css({ "--pos": now.sliders.tonnes, "--fill": "#ffffff" })}
          />
        </div>

        <fieldset className="field">
          <legend>Year you ship</legend>
          <div className="years">
            {YEARS.map((y) => (
              <label key={y}>
                <input type="radio" id={`year-${y}`} name="year" value={y} defaultChecked={y === START.year} autoComplete="off" />
                {y}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field">
          <div className="field-line">
            <label htmlFor="real">Your real number</label>
            <output id="real-out" htmlFor="real">
              {now.real}
            </output>
          </div>
          <input
            id="real"
            name="real"
            className="slide"
            type="range"
            autoComplete="off"
            min={REAL.min}
            max={REAL.max}
            step={REAL.step}
            defaultValue={START.real}
            aria-valuetext={`${now.real} of CO2 per tonne`}
            aria-describedby="real-help"
            style={css({ "--pos": now.sliders.real, "--fill": "#2b8cee" })}
          />
          <p className="field-help" id="real-help">
            {now.help}
          </p>
        </div>
      </div>

      <div className="answer">
        <p className="answer-lead">Extra carbon tax without your data</p>
        <output className="answer-sum" id="extra" htmlFor="product tonnes real" aria-live="off">
          {formatRupees(now.rupees)}
        </output>
        <p className="answer-sub" id="extra-line">
          {now.line}
        </p>
        <div className="bars">
          <div>
            <p className="bar-line">
              <span>Europe&apos;s default for India</span> <b id="assumed-out">{now.assumed}</b>
            </p>
            <div className="bar bar-hot" id="assumed-bar" style={css({ "--v": now.bars.assumed })} />
          </div>
          <div>
            <p className="bar-line">
              <span>Your real number</span> <b id="real-bar-out">{now.real}</b>
            </p>
            <div className="bar bar-cool" id="real-bar" style={css({ "--v": now.bars.real })} />
          </div>
        </div>
        <p className="fine">
          {`An estimate, not a quote. It uses the official carbon price of €${CARBON_PRICE.eur} (${CARBON_PRICE.period}) and €1 = ₹${RUPEES_PER_EURO.rate} (${RUPEES_PER_EURO.date}). It treats the free allowance as equal on both sides.`}
        </p>
      </div>
    </div>
  );
}
