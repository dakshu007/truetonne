/** Runs the client builder and the Next.js dev server together. */
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
const node = process.execPath;

spawnSync(node, ["scripts/client.mjs"], { stdio: "inherit" });
const jobs = [
  spawn(node, ["scripts/client.mjs", "--watch"], { stdio: "inherit" }),
  spawn(node, [next, "dev", ...process.argv.slice(2)], { stdio: "inherit" }),
];

const stop = () => jobs.forEach((job) => job.kill());
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
jobs.forEach((job) => job.on("exit", stop));
