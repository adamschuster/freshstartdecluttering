// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

/**
 * Where the site is served from.
 *
 * - While testing on GitHub's free address the site lives in a sub-folder:
 *     SITE_URL=https://adamschuster.github.io  BASE_PATH=/freshstartdecluttering
 * - Once the custom domain is connected it lives at the root:
 *     SITE_URL=https://www.freshstartdecluttering.net  BASE_PATH=/
 *
 * The GitHub Actions workflow sets these automatically (see .github/workflows/deploy.yml).
 */
const site = process.env.SITE_URL ?? "https://www.freshstartdecluttering.net";
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
  vite: {
    plugins: [tailwindcss()],
  },
});
