import { at } from "@/config/site";

type Props = {
  /** Start of the file names in /public. */
  name: "coil" | "coil-cool";
  /** Load straight away. Only for the first screen. */
  first?: boolean;
};

const WIDE = "(min-width: 1180px)";

const set = (name: string, shape: string, type: string, widths: number[]) =>
  widths.map((w) => `${at(`/${name}-${shape}-${w}.${type}`)} ${w}w`).join(", ");

/** The still picture of the coil. The 3D version starts from exactly the same view. */
export function Coil({ name, first }: Props) {
  return (
    <picture>
      <source
        media={WIDE}
        type="image/avif"
        srcSet={set(name, "wide", "avif", [1600, 2800])}
        sizes="100vw"
        width={1600}
        height={1000}
      />
      <source media={WIDE} type="image/webp" srcSet={at(`/${name}-wide-1600.webp`)} width={1600} height={1000} />
      <source
        type="image/avif"
        srcSet={set(name, "tall", "avif", [800, 1200, 1600])}
        sizes="100vw"
        width={800}
        height={800}
      />
      <img
        src={at(`/${name}-tall-800.webp`)}
        width={800}
        height={800}
        alt={
          name === "coil"
            ? "A polished steel coil rolling out a strip marked 2.75 tonnes of CO2 per tonne. The strip is orange beside the coil and cools to blue."
            : "The same steel coil, now fully cooled to blue."
        }
        decoding="async"
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : "auto"}
      />
    </picture>
  );
}
