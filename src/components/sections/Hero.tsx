import { CodeCheck } from "../CodeCheck";
import { Coil } from "../Coil";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-copy">
        <h1 id="hero-title">
          <span>Europe is guessing </span>
          <span>your carbon number. </span>
          <span>Prove the real one.</span>
        </h1>
        <p className="lead">
          TrueTonne is CBAM software for Indian exporters. Send your steel bills and get the emissions report your
          European buyer needs.
        </p>
        <CodeCheck />
      </div>
      {/* The picture shows first. src/client/stage.ts swaps in the live 3D coil. */}
      <div className="stage">
        <Coil name="coil" first />
        <canvas aria-hidden="true" />
      </div>
    </section>
  );
}
