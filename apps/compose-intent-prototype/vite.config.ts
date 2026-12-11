import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@composer-logic": resolve(__dirname, "../../docs/assets/composer/composer-logic.js"),
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5179,
  },
});