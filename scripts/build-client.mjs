import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const clientDir = path.join(rootDir, "client");
const candidateBins = [
  path.join(clientDir, "node_modules", "webpack", "bin", "webpack.js"),
  path.join(rootDir, "node_modules", "webpack", "bin", "webpack.js")
];

const webpackBin = candidateBins.find((p) => fs.existsSync(p));
if (!webpackBin) {
  throw new Error(
    "Could not locate webpack CLI in client/node_modules or root node_modules. Run `npm install`."
  );
}

execFileSync(
  process.execPath,
  [webpackBin, "--mode", "production", "--config", path.join(clientDir, "webpack.config.cjs")],
  { cwd: clientDir, stdio: "inherit" }
);
