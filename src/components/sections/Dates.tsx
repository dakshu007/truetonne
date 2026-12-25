import { TrendingUp } from "lucide-react";
import { dates } from "@/content/page";

export function Dates() {
  return (
    <section className="dates" id="dates" aria-labelledby="dates-title">
      <div className="wrap">
        <div className="dates-head">
          <h2 id="dates-title">CBAM dates: what changes, and when</h2>
          <p className="lead">The longer you wait, the more of 2027 your buyers pay for at the default.</p>
        </div>
        <ol>
          {dates.map((d) => (
            <li key={d.iso}>
              <time dateTime={d.iso}>{d.when}</time>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
              <span className="mark">
                <TrendingUp size={18} aria-hidden="true" />
                Mark-up {d.markUp}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
