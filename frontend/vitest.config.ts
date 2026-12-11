import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    globals: true,
    exclude: ["**/node_modules/**", "**/.next/**", "**/e2e/**"],
    // Node 25+ ships its own global `localStorage` (undefined without
    // --localstorage-file) that shadows jsdom's, so the chatStore/theme suites
    // failed on a current Node while passing on CI's Node 22. Turning Node's
    // Web Storage off in the workers leaves jsdom's real implementation in
    // place; the flag is accepted (and a no-op) on Node 22.
    execArgv: ["--no-experimental-webstorage"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
});
