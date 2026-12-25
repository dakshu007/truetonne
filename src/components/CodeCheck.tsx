import { ArrowRight, CalendarClock, CircleCheck, CircleHelp, Flame } from "lucide-react";
import { param, tool } from "@/lib/webmcp";

const EXAMPLES = [
  { label: "Bolts", code: "7318 15" },
  { label: "Castings", code: "7325 99" },
  { label: "Pumps", code: "8413 70" },
];

/** The HS code check. src/client/check.ts makes it work. */
export function CodeCheck() {
  const icon = { size: 26, strokeWidth: 1.75, "aria-hidden": true } as const;
  return (
    <form
      id="check"
      className="check"
      noValidate
      {...tool(
        "check_cbam_hs_code",
        "Check whether goods with an HS code pay the EU carbon border tax (CBAM) today, join in January 2028, or are not listed.",
        true,
      )}
    >
      <label className="check-label" htmlFor="hs">
        Check your HS code
      </label>
      <div className="check-row">
        <input
          id="hs"
          name="hs_code"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          enterKeyHint="go"
          maxLength={12}
          placeholder="7318 15"
          aria-describedby="hs-help"
          {...param("HS code of the goods, 4 to 8 digits, for example 731815")}
        />
        <button className="btn" type="submit">
          Check code
        </button>
      </div>
      <div className="check-more">
        <p id="hs-help">4 to 8 digits, from your shipping bill</p>
        <div className="chips" role="group" aria-label="Examples">
          {EXAMPLES.map((x) => (
            <button key={x.code} type="button" data-code={x.code} aria-pressed="false">
              {x.label}
            </button>
          ))}
        </div>
      </div>
      <div className="verdict" role="status" />
      <template>
        <i data-icon="flame">
          <Flame {...icon} />
        </i>
        <i data-icon="calendar">
          <CalendarClock {...icon} />
        </i>
        <i data-icon="clear">
          <CircleCheck {...icon} />
        </i>
        <i data-icon="help">
          <CircleHelp {...icon} />
        </i>
        <i data-icon="arrow">
          <ArrowRight size={18} aria-hidden="true" />
        </i>
      </template>
    </form>
  );
}
