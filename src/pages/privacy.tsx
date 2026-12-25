import type { PageConfig } from "next";
import { Seo } from "@/components/Seo";
import { Shell } from "@/components/Shell";
import { analytics } from "@/config/analytics";
import { at, site } from "@/config/site";

export const config: PageConfig = { unstable_runtimeJS: false };

export default function Privacy() {
  const { email, whatsapp } = site.contact;
  return (
    <Shell>
      <Seo
        title={`Privacy | ${site.name}`}
        description={`What ${site.name} collects through its sign-up form, why, and how to have it removed.`}
        path="/privacy"
      />
      <article className="plain">
        <h1>Privacy</h1>
        <h2>What we collect</h2>
        <p>
          When you send the sign-up form we receive your name, WhatsApp number, company name and, if you add it, your
          HS code. The code check and the calculator run in your browser. What you type there is not sent to us.
        </p>
        <h2>Why we use it</h2>
        <p>Only to contact you about your emissions report. We don&apos;t sell your details or use them for ads.</p>
        {analytics.trim() && (
          <>
            <h2>Visitor numbers</h2>
            <p>
              We use an analytics tool to count visits and see which parts of the site are used. It may set cookies or
              read basic details about your device.
            </p>
          </>
        )}
        <h2>How long we keep it</h2>
        <p>Until you ask us to remove it, or until we no longer need it for your report.</p>
        <h2>Your choices</h2>
        <p>
          You can ask to see, correct or delete your details, or withdraw your consent, at any time.
          {email && (
            <>
              {" "}
              Write to <a href={`mailto:${email}`}>{email}</a>.
            </>
          )}
          {whatsapp && (
            <>
              {" "}
              {email ? "Or message" : "Message"} us on <a href={`https://wa.me/${whatsapp}`}>WhatsApp</a>.
            </>
          )}
          {!email && !whatsapp && " Reply to any message we send you and we'll do it."}
        </p>
        <a className="btn" href={at("/")}>
          Back to the home page
        </a>
      </article>
    </Shell>
  );
}
