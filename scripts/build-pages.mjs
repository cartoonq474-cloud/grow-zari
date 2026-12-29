import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const rootDir = process.cwd();
const nextDir = path.join(rootDir, ".next");
const outDir = path.join(rootDir, "out");
const apiRouteFile = path.join(rootDir, "src", "app", "api", "enquiry", "route.ts");

// Clean previous build artifacts so stale .next/types never reference the API route
fs.rmSync(nextDir, { recursive: true, force: true });
fs.rmSync(outDir, { recursive: true, force: true });

let apiRouteBackup = null;
if (fs.existsSync(apiRouteFile)) {
  apiRouteBackup = fs.readFileSync(apiRouteFile, "utf8");
  fs.rmSync(apiRouteFile, { force: true });
}

let exitCode = 1;
try {
  const nextBin = path.resolve(rootDir, "node_modules", "next", "dist", "bin", "next");
  const result = spawnSync(process.execPath, [nextBin, "build"], {
    stdio: "inherit",
    env: {
      ...process.env,
      GITHUB_PAGES: "true",
      NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH ?? "/grow-zari",
      NEXT_PUBLIC_SITE_URL:
        process.env.NEXT_PUBLIC_SITE_URL ??
        "https://cartoonq474-cloud.github.io/grow-zari",
    },
  });
  exitCode = result.status ?? 1;
  if (exitCode === 0 && fs.existsSync(outDir)) {
    fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
  }
} finally {
  if (apiRouteBackup !== null) {
    fs.mkdirSync(path.dirname(apiRouteFile), { recursive: true });
    fs.writeFileSync(apiRouteFile, apiRouteBackup, "utf8");
  }
}

process.exit(exitCode);
