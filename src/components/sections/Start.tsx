import { LeadForm } from "../LeadForm";
import { Coil } from "../Coil";

export function Start() {
  return (
    <section className="start" id="start" aria-labelledby="start-title">
      <div className="wrap">
        <div className="start-copy">
          <h2 id="start-title">Get your first CBAM report</h2>
          <p className="lead">Leave your number. We&apos;ll message you on WhatsApp with the exact papers to send.</p>
        </div>
        <LeadForm />
      </div>
      <div className="start-art" aria-hidden="true">
        <Coil name="coil-cool" />
      </div>
    </section>
  );
}
