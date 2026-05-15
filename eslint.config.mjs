import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const nextCompatPath = new URL("./node_modules/@eslint/eslintrc", import.meta.url);

let config;

if (existsSync(nextCompatPath)) {
  const { FlatCompat } = await import("@eslint/eslintrc");
  const compat = new FlatCompat({ baseDirectory: __dirname });
  config = [
    ...compat.extends("next/core-web-vitals", "next/typescript"),
    { ignores: [".next/**", "node_modules/**", ".offline-types/**"] }
  ];
} else {
  config = [
    { ignores: [".next/**", "node_modules/**", ".offline-types/**", "**/*.ts", "**/*.tsx", "next-env.d.ts"] },
    {
      files: ["**/*.{js,mjs,cjs}"],
      languageOptions: { ecmaVersion: "latest", sourceType: "module" },
      rules: { "no-unused-vars": "warn", "no-undef": "off" }
    }
  ];
}

export default config;
