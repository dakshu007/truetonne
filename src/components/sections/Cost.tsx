import { Calculator } from "../Calculator";

export function Cost() {
  return (
    <section className="calc" id="cost" aria-labelledby="cost-title">
      <div className="wrap">
        <h2 id="cost-title">What is missing CBAM data costing your buyers?</h2>
        <Calculator />
      </div>
    </section>
  );
}
