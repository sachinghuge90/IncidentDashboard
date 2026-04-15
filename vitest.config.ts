import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      api: "/src/api",
      components: "/src/components",
      constant: "/src/constant",
      hooks: "/src/hooks",
      styles: "/src/styles",
      types: "/src/types",
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    css: true,
    coverage: {
      exclude: ["**/*.styles.ts"],
    },
  },
});
