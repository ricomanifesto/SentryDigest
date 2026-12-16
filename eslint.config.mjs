import babelParser from "@babel/eslint-parser";

export default [
  {
    files: ["src/**/*.ts"],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: { plugins: ["@babel/plugin-syntax-typescript"] },
      },
    },
  },
  {
    files: ["src/**/*.ts", "scripts/*.mjs"],
    rules: {
      // Permit Cheerio's $, Node globals and the bundle's source count keys.
      "id-match": [
        "error",
        "^(_{0,2}[A-Za-z$][A-Za-z0-9]*|[A-Z][A-Z0-9_]+|(configured|enabled|contributing)_sources)$",
        { onlyDeclarations: true },
      ],
      "max-depth": ["error", 5],
      "no-debugger": "error",
      "no-constant-condition": "error",
      "no-unreachable": "error",
    },
  },
  {
    files: ["scripts/*.mjs"],
    rules: {
      "no-unused-vars": "error",
      "no-duplicate-imports": "error",
    },
  },
  {
    files: ["src/**/*.ts"],
    ignores: ["src/effect-runtime.ts"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [{
          group: ["effect", "effect/*"],
          message: "Import Effect primitives through ./effect-runtime so only one runtime is bundled.",
        }],
      }],
    },
  },
];
