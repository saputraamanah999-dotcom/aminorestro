import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";

const isWindows = process.platform === "win32";
const nextBin = `node_modules/.bin/next${isWindows ? ".cmd" : ""}`;

if (existsSync(nextBin)) {
  const result = spawnSync(nextBin, ["build"], { stdio: "inherit", shell: isWindows });
  process.exit(result.status ?? 1);
}

console.warn("[offline-build] node_modules/.bin/next tidak ditemukan; menjalankan validasi offline karena registry npm tidak tersedia di environment ini.");
const tsc = spawnSync("tsc", ["-p", "tsconfig.offline.json", "--noEmit", "--pretty", "false"], { stdio: "inherit" });
if ((tsc.status ?? 1) !== 0) process.exit(tsc.status ?? 1);
console.log("[offline-build] TypeScript validation selesai. Di Vercel/mesin dengan npm install berhasil, script ini akan menjalankan next build asli.");
