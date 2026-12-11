import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "**/dist/**",
      "**/coverage/**",
      "**/node_modules/**",
      "examples/**",
      "tests/fixtures/**",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["packages/**/*.ts"],
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
  {
    files: ["packages/core/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@stupefy/cli", "@stupefy/cli/*", "**/cli/**"],
              message: "Boundary violation: core must never import from cli.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["packages/markdown/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@stupefy/renderer", "@stupefy/renderer/*", "**/renderer/**"],
              message: "Boundary violation: markdown must never import from renderer.",
            },
            {
              group: ["@stupefy/cli", "@stupefy/cli/*", "**/cli/**"],
              message: "Boundary violation: markdown must never import from cli.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["packages/renderer/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@stupefy/markdown", "@stupefy/markdown/*", "**/markdown/**"],
              message: "Boundary violation: renderer must never import from markdown.",
            },
            {
              group: ["@stupefy/cli", "@stupefy/cli/*", "**/cli/**"],
              message: "Boundary violation: renderer must never import from cli.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["packages/shared/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@stupefy/cli",
                "@stupefy/core",
                "@stupefy/markdown",
                "@stupefy/renderer",
                "@stupefy/dev-server",
              ],
              message: "Boundary violation: shared must not depend on other workspace packages.",
            },
          ],
        },
      ],
    },
  },
);
