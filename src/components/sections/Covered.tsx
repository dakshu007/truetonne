import {
  Anvil,
  Armchair,
  Bolt,
  Cable,
  Car,
  CircleDot,
  Columns3,
  Construction,
  CookingPot,
  Cylinder,
  Droplets,
  Fan,
  Flame,
  Layers,
  PlugZap,
  Rows3,
  Shapes,
  Spline,
  Truck,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";

type Row = [LucideIcon, string, string];

const TODAY: Row[] = [
  [Bolt, "Bolts, screws and nuts", "7318"],
  [Cylinder, "Pipes and tubes", "7304 to 7306"],
  [CircleDot, "Pipe fittings and flanges", "7307"],
  [Construction, "Steel structures", "7308"],
  [Anvil, "Forged and other steel parts", "7326"],
  [Rows3, "Bars, rods and wire", "7213 to 7217"],
  [Layers, "Coil, sheet and plate", "7208 to 7212"],
  [Columns3, "Aluminium profiles", "7604"],
  [Shapes, "Other aluminium parts", "7616"],
];

const NEXT: Row[] = [
  [Flame, "Castings", "7325"],
  [Cable, "Wire rope", "7312"],
  [Spline, "Springs", "7320"],
  [CookingPot, "Steel kitchenware", "7323"],
  [Droplets, "Pumps", "8413"],
  [Fan, "Electric motors", "8501"],
  [PlugZap, "Transformers", "8504"],
  [Car, "Vehicle parts", "8708"],
  [Truck, "Trailers", "8716"],
  [Armchair, "Metal furniture", "9403"],
];

function List({ id, title, rows, tone, metal }: { id: string; title: string; rows: Row[]; tone: string; metal: string }) {
  return (
    <div style={{ "--tone": tone, "--metal": metal } as CSSProperties}>
      <h3 id={id}>
        <i aria-hidden="true" />
        {title}
      </h3>
      <ul aria-labelledby={id}>
        {rows.map(([Icon, name, code]) => (
          <li key={code}>
            <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
            <span>{name}</span>
            <span>
              <span className="sr">HS </span>
              {code}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Covered() {
  return (
    <section className="covered" id="products" aria-labelledby="covered-title">
      <div className="wrap">
        <div className="covered-head">
          <h2 id="covered-title">Is your product covered by CBAM?</h2>
          <p className="lead">
            Common exports from Indian factories are below. For 2028, some codes are only partly covered, so{" "}
            <a href="#check">check your own HS code</a>.
          </p>
        </div>
        <div className="lists">
          <List
            id="covered-today"
            title="Taxed today"
            rows={TODAY}
            tone="#b8430f"
            metal="linear-gradient(90deg,#b8430f,#e2861a,#f2b431)"
          />
          <List
            id="covered-next"
            title="Joining in January 2028"
            rows={NEXT}
            tone="#6d2371"
            metal="linear-gradient(90deg,#5a279b,#8c2556)"
          />
        </div>
      </div>
    </section>
  );
}
