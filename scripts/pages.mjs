/**
 * Builds the site as plain files in the "out" folder, for GitHub Pages.
 *
 * Pages has no server, so the sign-up route is left out. The form then posts straight to
 * NEXT_PUBLIC_LEAD_URL. Without that address it says that sign-ups aren't open yet.
 */
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

/** Change this when the site moves to its own domain. */
const address = process.env.NEXT_PUBLIC_SITE_URL || "https://dakshu007.github.io/truetonne";

const env = {
  ...process.env,
  PAGES: "1",
  NEXT_PUBLIC_SITE_URL: address,
  NEXT_PUBLIC_BASE_PATH: new URL(address).pathname.replace(/\/$/, ""),
};
const next = createRequire(import.meta.url).resolve("next/dist/bin/next");

for (const args of [["scripts/client.mjs"], [next, "build"]]) {
  const { status } = spawnSync(process.execPath, args, { stdio: "inherit", env });
  if (status !== 0) process.exit(status ?? 1);
}

console.log(`\nReady in "out", made for ${address}/`);
