import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["ai-powered/leadflow/tests/**/*.test.ts"],
  },
  resolve: {
    alias: {
      "@ai-powered/leadflow": path.resolve(__dirname, "src"),
    },
  },
});
