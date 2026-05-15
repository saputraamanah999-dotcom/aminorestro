import { spawnSync } from "node:child_process";

const isWindows = process.platform === "win32";
const result = spawnSync("next", ["build"], { stdio: "inherit", shell: isWindows });
process.exit(result.status ?? 1);
