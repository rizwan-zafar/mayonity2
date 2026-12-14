import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["ai-powered/invoice-intake/tests/**/*.test.ts"],
  },
  resolve: {
    alias: {
      "@ai-powered/invoice-intake": path.resolve(__dirname, "src"),
    },
  },
});