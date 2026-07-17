import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["eslint", "typescript", "unicorn", "react", "react-perf", "oxc"],
  jsPlugins: ["@tanstack/eslint-plugin-router"],
  ignorePatterns: ["**/routeTree.gen.ts", "dist/"],
  options: {
    typeAware: true,
  },
  rules: {
    "react/rules-of-hooks": "error",
    "react/only-export-components": [
      "error",
      {
        // allow some tanstack router HOCs for this rule
        customHOCs: ["createFileRoute", "createRootRoute", "createLink"],
      },
    ],
    "@tanstack/router/create-route-property-order": "error",
  },
});
