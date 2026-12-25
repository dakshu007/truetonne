import { Plus } from "lucide-react";
import { questions } from "@/content/page";

export function Questions() {
  return (
    <section className="faq" id="questions" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="faq-head">
          <h2 id="faq-title">CBAM questions exporters ask</h2>
        </div>
        <div>
          {questions.map((x, i) => (
            <details key={x.q} name="faq" open={i === 0}>
              <summary>
                {x.q}
                <Plus size={26} strokeWidth={1.75} aria-hidden="true" />
              </summary>
              <p>{x.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
