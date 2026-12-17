import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { packages, readManifests } from "./release-check.mjs";

const [destination] = process.argv.slice(2);
if (!destination) throw new Error("请指定打包输出路径");
const directory = resolve(destination);
mkdirSync(directory, { recursive: true });
const tarballs = readManifests().map(({ version }, index) => {
  const name = packages[index];
  execFileSync("pnpm", ["--dir", "packages/" + name, "pack", "--pack-destination", directory], {
    stdio: "inherit"
  });
  return "tidaltolabs-" + name + "-" + version + ".tgz";
});
const consumer = mkdtempSync(join(tmpdir(), "rendering-consumer-"));
try {
  writeFileSync(join(consumer, "package.json"), JSON.stringify({ private: true }), "utf8");
  execFileSync(
    "npm",
    ["install", "--ignore-scripts", "--no-audit", "--no-fund", ...tarballs.map((file) => join(directory, file))],
    { cwd: consumer, stdio: "inherit" }
  );
  writeFileSync(join(consumer, "check.mjs"), readFileSync(new URL("./package-consumer.mjs", import.meta.url)));
  execFileSync(process.execPath, ["check.mjs"], { cwd: consumer, stdio: "inherit" });
} finally {
  rmSync(consumer, { recursive: true, force: true });
}
const checksums = tarballs.map((file) => {
  return createHash("sha512").update(readFileSync(join(directory, file))).digest("hex") + "  " + file;
});
writeFileSync(join(directory, "SHA512SUMS.txt"), checksums.join("\n") + "\n", "utf8");
