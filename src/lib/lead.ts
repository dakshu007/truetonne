export type Lead = { name: string; phone: string; company: string; code: string; website: string };
export type LeadErrors = Partial<Record<"name" | "phone" | "company" | "code", string>>;

/** Used by the form in the browser and again on the server. */
export function checkLead(raw: Record<string, unknown>): { lead: Lead; errors: LeadErrors } {
  const text = (key: string) => String(raw[key] ?? "").trim().slice(0, 120);
  const lead: Lead = {
    name: text("name"),
    phone: text("phone"),
    company: text("company"),
    code: text("code"),
    website: text("website"),
  };
  const errors: LeadErrors = {};
  if (lead.name.length < 2) errors.name = "Enter your name.";
  const digits = lead.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) errors.phone = "Enter a WhatsApp number with at least 10 digits.";
  if (lead.company.length < 2) errors.company = "Enter your company name.";
  if (lead.code && !/^\d{4,8}$/.test(lead.code.replace(/[\s.]/g, ""))) {
    errors.code = "Use 4 to 8 digits, or leave this empty.";
  }
  return { lead, errors };
}
