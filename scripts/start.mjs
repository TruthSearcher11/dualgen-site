#!/usr/bin/env node
/**
 * Production start for a Node host (Railway).
 * Listens on PORT (default 3000) and 0.0.0.0. Applies migrations when
 * DATABASE_URL is set, then starts the Nitro server. No secrets are printed.
 */
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(root, "..");
const entry = join(projectRoot, ".output", "server", "index.mjs");

if (!existsSync(entry)) {
  console.error(
    "[start] Missing .output/server/index.mjs. Build with NITRO_PRESET=node (Railway sets this via RAILWAY_ENVIRONMENT).",
  );
  process.exit(1);
}

const port = process.env.PORT?.trim() || "3000";
const host = process.env.HOST?.trim() || "0.0.0.0";

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: projectRoot,
      stdio: "inherit",
      env: process.env,
    });
    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${args.join(" ")} exited ${code}`));
    });
  });
}

await run(process.execPath, [join(root, "migrate.mjs")]);

const server = spawn(process.execPath, [entry], {
  cwd: projectRoot,
  stdio: "inherit",
  env: {
    ...process.env,
    PORT: port,
    HOST: host,
    NITRO_HOST: process.env.NITRO_HOST?.trim() || host,
  },
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.kill(signal));
}

server.on("exit", (code, signal) => {
  if (signal) process.exit(1);
  process.exit(code ?? 1);
});
