import { Check } from "lucide-react";
import { prices } from "@/content/page";

const FIRST = [
  "We collect the papers with you on WhatsApp",
  "We ask your suppliers for missing figures",
  "You get a report ready for an accredited verifier",
];

const YEAR = ["All your CBAM products", "A fresh report every quarter", "Supplier reminders all year"];

function Points({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((t) => (
        <li key={t}>
          <Check size={22} strokeWidth={2} aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Price() {
  return (
    <section className="price" id="price" aria-labelledby="price-title">
      <div className="wrap">
        <div className="price-head">
          <h2 id="price-title">Start with one product</h2>
          <p className="lead">See your real number first. Decide about the rest after that.</p>
        </div>
        <div className="offers">
          <div className="offer offer-main">
            <h3>First report</h3>
            <span className="offer-price">{prices.firstReport}</span>
            <p>Once, for one product</p>
            <Points items={FIRST} />
            <a className="btn" href="#start">
              Get your first report
            </a>
          </div>
          <div className="offer">
            <h3>Whole factory</h3>
            <span className="offer-price">{prices.yearly}</span>
            <p>Every year, for one factory</p>
            <Points items={YEAR} />
            <a className="link" href="#start">
              Ask about your factory
            </a>
          </div>
        </div>
        <div className="price-note">
          <p>
            <strong>The verifier&apos;s fee is separate.</strong> An accredited verifier charges you directly for
            checking the report.
          </p>
          <p>
            <strong>Some of it may come back.</strong> India&apos;s TRACE scheme refunds up to 95% of listed export
            certification costs for micro and small firms. Check the current DGFT list first.
          </p>
        </div>
      </div>
    </section>
  );
}
