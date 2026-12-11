import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
      "@composer-logic": resolve(__dirname, "../../docs/assets/composer/composer-logic.js"),
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5179,
  },
});