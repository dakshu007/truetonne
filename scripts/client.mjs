/**
 * Builds the small browser script and the CSS for the landing page.
 *
 * The page itself is plain HTML made by React on the server. It ships without the Next.js
 * runtime, which is what keeps the phone score at 100. This script makes the few kilobytes
 * that run the code check, the calculator, the form and, later, the 3D coil.
 *
 * node scripts/client.mjs           one build
 * node scripts/client.mjs --watch   rebuild on every change
 */
import { context } from "esbuild";
import { mkdir, rm, writeFile } from "node:fs/promises";

const watch = process.argv.includes("--watch");
const outdir = "public/_client";
const styles = ["base", "top", "story", "sections"];
const made = { script: "", css: "" };
const fonts = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/fonts/`;
const env = (name) => JSON.stringify(process.env[name] ?? "");

async function save() {
  if (!made.script || !made.css) return;
  await mkdir("src/generated", { recursive: true });
  await writeFile("src/generated/assets.json", JSON.stringify(made));
}

const report = (name, read) => ({
  name,
  setup(build) {
    build.onEnd(async (result) => {
      if (result.errors.length) return;
      await read(result);
      await save();
      console.log(`${name} ready`);
    });
  },
});

await rm(outdir, { recursive: true, force: true });

const script = await context({
  entryPoints: { main: "src/client/main.ts" },
  outdir,
  bundle: true,
  splitting: true,
  format: "esm",
  target: ["chrome111", "safari16.4", "firefox115"],
  entryNames: "[name]-[hash]",
  chunkNames: "[name]-[hash]",
  minify: !watch,
  metafile: true,
  legalComments: "eof",
  define: { "process.env.PAGES": env("PAGES"), "process.env.NEXT_PUBLIC_LEAD_URL": env("NEXT_PUBLIC_LEAD_URL") },
  plugins: [
    report("client script", ({ metafile }) => {
      const main = Object.entries(metafile.outputs).find(([, o]) => o.entryPoint === "src/client/main.ts");
      made.script = `/${main[0].replace(/^public\//, "")}`;
    }),
  ],
});

const css = await context({
  stdin: { contents: styles.map((s) => `@import "./${s}.css";`).join("\n"), resolveDir: "src/styles", loader: "css" },
  bundle: true,
  write: false,
  minify: true,
  external: ["*.woff2"],
  target: ["chrome111", "safari16.4", "firefox115"],
  plugins: [
    report("client styles", ({ outputFiles }) => {
      made.css = outputFiles[0].text.trim().replaceAll("../../public/fonts/", fonts);
    }),
  ],
});

if (watch) {
  await Promise.all([script.watch(), css.watch()]);
} else {
  await Promise.all([script.rebuild(), css.rebuild()]);
  await Promise.all([script.dispose(), css.dispose()]);
}
