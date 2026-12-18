import { config } from "@remotion/eslint-config-flat";
import globals from "globals";

export default [
  { ignores: ["node_modules", "out", "renders", "public", "archive"] },
  ...config,
  // Node scripts (render helpers) run outside the browser
  { files: ["scripts/**/*.mjs", "*.config.*"], languageOptions: { globals: globals.node } },
];
