import type { CSSProperties } from "react";
import { SAMPLE } from "@/lib/cbam";
import { sample } from "@/content/page";
import { CO2 } from "../CO2";

export function Gap() {
  return (
    <section className="gap" aria-labelledby="gap-title">
      <div className="wrap gap-head">
        <h2 id="gap-title">Without your papers, the same bolts look {sample.times} times dirtier.</h2>
        <p className="lead">
          When a supplier can&apos;t prove its emissions, Europe uses a default value for India and adds a mark-up that
          grows each year. Your buyer pays the difference. Then it comes back to your price.
        </p>
      </div>
      <div className="strips">
        <div className="strip strip-hot">
          <p className="strip-label">
            Europe&apos;s default in {SAMPLE.year}, tonnes of <CO2 /> per tonne of bolts
          </p>
          <div className="strip-metal">
            <b>{sample.assumed}</b>
          </div>
        </div>
        <div className="strip strip-cool" style={{ "--share": sample.share } as CSSProperties}>
          <p className="strip-label">The factory&apos;s real number</p>
          <div className="strip-metal">
            <b>{sample.real}</b>
          </div>
        </div>
      </div>
      <div className="wrap gap-foot">
        <strong>The gap costs the buyer {sample.perTonne} on every tonne.</strong>
        <p className="fine">
          A sample factory making threaded bolts (HS {SAMPLE.code}). Carbon price {sample.carbonPrice}, the official
          figure for July to September 2026. The free allowance is treated as equal on both sides.
        </p>
      </div>
    </section>
  );
}
