import { BadgeCheck, CheckCheck, CircleCheck, FileText, Image as Photo } from "lucide-react";
import type { CSSProperties } from "react";
import { SAMPLE } from "@/lib/cbam";
import { sample } from "@/content/page";
import { CO2 } from "../CO2";
import { Mark } from "../Mark";

const n = (value: number) => ({ "--n": value }) as CSSProperties;

function AppBar({ note }: { note: string }) {
  return (
    <div className="app-bar">
      <span>
        <Mark size={22} />
      </span>
      <div>
        <strong>TrueTonne</strong>
        <small>{note}</small>
      </div>
    </div>
  );
}

function Chat() {
  return (
    <div className="phone" role="img" aria-label="Sample chat. A factory sends a steel bill and a mill certificate. TrueTonne reads both and asks the mill for the missing emissions figure.">
      <div className="phone-screen">
        <AppBar note="Bolts, January to March" />
        <div className="chat">
          <div className="say file me">
            <span>
              <FileText size={21} />
            </span>
            <p>
              <strong>Steel bill 118</strong>
              <small>PDF, 2 pages</small>
            </p>
          </div>
          <div className="say file me">
            <span>
              <Photo size={21} />
            </span>
            <p>
              <strong>Mill certificate</strong>
              <small>Photo</small>
            </p>
          </div>
          <p className="say">Got both. 42.6 tonnes of wire rod, heat number 24B1187.</p>
          <p className="say">The mill&apos;s emissions figure is missing. Shall I ask them?</p>
          <p className="say me">Yes, ask them</p>
          <p className="say">Asked. I&apos;ll remind them every two days until it comes.</p>
          <p className="say done">
            <CheckCheck size={18} />
            Mill figure received
          </p>
        </div>
      </div>
    </div>
  );
}

function Breakdown() {
  return (
    <div className="phone" role="img" aria-label={`Sample result. Bolts, ${sample.real} tonnes of CO2 per tonne: ${sample.steel} from the steel bought and ${sample.fuel} from furnace gas.`}>
      <div className="phone-screen">
        <AppBar note="Bolts, January to March" />
        <div className="sum">
          <small>Your real number</small>
          <b>{sample.real}</b>
          <p>
            tonnes of <CO2 /> per tonne of bolts
          </p>
          <div className="parts" style={{ "--a": `${(SAMPLE.steel / SAMPLE.real) * 100}%` } as CSSProperties}>
            <i style={{ "--c": "#6d2371" } as CSSProperties} />
            <i style={{ "--c": "#d9731a" } as CSSProperties} />
          </div>
          <ul className="rows">
            <li>
              <i style={{ "--c": "#6d2371" } as CSSProperties} />
              Steel you bought <b>{sample.steel}</b>
            </li>
            <li>
              <i style={{ "--c": "#d9731a" } as CSSProperties} />
              Gas for your furnace <b>{sample.fuel}</b>
            </li>
          </ul>
        </div>
        <div className="box">
          <ul className="rows">
            {["12 of 12 steel bills read", "Every heat matched to its mill", "Fuel bills match production"].map((t) => (
              <li key={t}>
                <CircleCheck size={19} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Report() {
  return (
    <div className="report" role="img" aria-label={`Sample report for the buyer. Threaded bolts, HS ${SAMPLE.code}, ${sample.real} tonnes of CO2 per tonne against a default of ${sample.assumed}. Ready for the verifier.`}>
      <div className="report-head">
        <strong>
          Emissions
          <br />
          report
        </strong>
        <Mark size={34} />
      </div>
      <dl>
        <div>
          <dt>Product</dt>
          <dd>{SAMPLE.product}</dd>
        </div>
        <div>
          <dt>HS code</dt>
          <dd>{SAMPLE.code}</dd>
        </div>
        <div>
          <dt>Period</dt>
          <dd>January to March {SAMPLE.year}</dd>
        </div>
        <div>
          <dt>Europe&apos;s default</dt>
          <dd>{sample.assumed} t</dd>
        </div>
      </dl>
      <div className="report-main">
        <b>{sample.real} t</b>
        <CO2 /> per tonne of bolts
      </div>
      <p className="stamp">
        <BadgeCheck size={22} />
        Ready for the verifier
      </p>
    </div>
  );
}

export function How() {
  return (
    <section className="how" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <div className="how-head">
          <h2 id="how-title">Send papers. Get a number you can prove.</h2>
        </div>
        <ol className="sheets">
          <li className="sheet" style={n(0)}>
            <div className="sheet-copy">
              <h3>Send what you already have</h3>
              <p>
                Steel bills, mill certificates and fuel bills. Send them on WhatsApp. A phone photo is fine, and there
                is no new software to learn.
              </p>
            </div>
            <div className="sheet-show">
              <Chat />
            </div>
          </li>
          <li className="sheet" style={n(1)}>
            <div className="sheet-copy">
              <h3>We find the real number</h3>
              <p>
                Most of it comes from the steel you buy. TrueTonne reads every bill, matches each batch to the mill
                that made it, and asks your suppliers for whatever is missing.
              </p>
            </div>
            <div className="sheet-show">
              <Breakdown />
            </div>
          </li>
          <li className="sheet" style={n(2)}>
            <div className="sheet-copy">
              <h3>Your buyer gets the report</h3>
              <p>
                One clear file with every figure traced back to a bill. An accredited verifier checks it, and your buyer
                uses your number instead of the default.
              </p>
            </div>
            <div className="sheet-show">
              <Report />
            </div>
          </li>
        </ol>
        <p className="fine sample-note">The screens show sample data. TrueTonne is in early access.</p>
      </div>
    </section>
  );
}
