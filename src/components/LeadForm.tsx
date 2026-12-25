import { CircleCheck } from "lucide-react";
import { at, site } from "@/config/site";
import { param, tool } from "@/lib/webmcp";

type Field = {
  id: "name" | "phone" | "company" | "code";
  label: string;
  type?: string;
  inputMode?: "tel" | "numeric";
  autoComplete: string;
  hint: string;
};

const FIELDS: Field[][] = [
  [
    { id: "name", label: "Your name", autoComplete: "name", hint: "Full name of the person to contact" },
    {
      id: "phone",
      label: "WhatsApp number",
      type: "tel",
      inputMode: "tel",
      autoComplete: "tel",
      hint: "WhatsApp number with country code",
    },
  ],
  [
    { id: "company", label: "Company", autoComplete: "organization", hint: "Name of the exporting company" },
    {
      id: "code",
      label: "HS code (optional)",
      inputMode: "numeric",
      autoComplete: "off",
      hint: "HS code of the main product, if known",
    },
  ],
];

/** The sign-up form. src/client/form.ts checks it and sends it to /api/lead. */
export function LeadForm() {
  return (
    <>
      <form
        id="lead"
        className="form"
        noValidate
        {...tool(
          "request_first_cbam_report",
          "Ask TrueTonne to prepare a first CBAM emissions report for an Indian exporter. Sends contact details, so the person must agree first.",
        )}
      >
        {FIELDS.map((pair) => (
          <div className="form-pair" key={pair[0].id}>
            {pair.map((f) => (
              <div key={f.id}>
                <label htmlFor={`lead-${f.id}`}>{f.label}</label>
                <input
                  id={`lead-${f.id}`}
                  name={f.id}
                  type={f.type ?? "text"}
                  inputMode={f.inputMode}
                  autoComplete={f.autoComplete}
                  maxLength={120}
                  {...param(f.hint)}
                />
                <p className="form-error" id={`lead-${f.id}-error`} hidden />
              </div>
            ))}
          </div>
        ))}
        {/* Only robots fill this in. */}
        <div className="sr" aria-hidden="true">
          <input id="lead-website" name="website" type="text" tabIndex={-1} autoComplete="off" {...param("Leave this empty")} />
        </div>
        <div className="form-send">
          <button className="btn" type="submit">
            Get your first report
          </button>
          <p className="form-error" role="alert" />
          {site.contact.whatsapp && (
            <p data-elsewhere hidden>
              <a href={`https://wa.me/${site.contact.whatsapp}`}>Message us on WhatsApp instead</a>
            </p>
          )}
          <p className="fine">
            We use these details only to contact you about your report. Read our <a href={at("/privacy")}>privacy note</a>.
          </p>
        </div>
      </form>
      <template id="lead-done">
        <div className="form-done" role="status" tabIndex={-1}>
          <CircleCheck size={30} strokeWidth={1.75} aria-hidden="true" />
          <strong>We have your details</strong>
          <p>We&apos;ll message you on WhatsApp with the list of papers to send.</p>
        </div>
      </template>
    </>
  );
}
