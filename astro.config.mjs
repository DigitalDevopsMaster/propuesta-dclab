// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Propuesta: se publica en GitHub Pages bajo /propuesta-dclab.
// Sitio final: SITIO=https://<dominio> BASE=/ npm run build
const SITIO = process.env.SITIO ?? "https://digitaldevopsmaster.github.io";
const BASE = process.env.BASE ?? "/propuesta-dclab";

export default defineConfig({
  site: SITIO,
  base: BASE,
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "auto" },
  compressHTML: true,
  integrations: [sitemap({ filter: (p) => !p.includes("/404") })],
});
