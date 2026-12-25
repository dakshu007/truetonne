import { at } from "@/config/site";

export default function NotFound() {
  return (
    <article className="plain">
      <h1>This page isn&apos;t here</h1>
      <p>The link may be old or mistyped. You can still check your HS code on the home page.</p>
      <a className="btn" href={at("/#check")}>
        Check your HS code
      </a>
    </article>
  );
}
