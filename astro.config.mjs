import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.URL || "http://localhost:4321",
  devToolbar: { enabled: false },
  // Scripts y estilos como archivos externos, para que la CSP no necesite 'unsafe-inline'
  build: { inlineStylesheets: "never" },
  vite: { build: { assetsInlineLimit: 0 } },
});