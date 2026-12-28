import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import purgecss from "astro-purgecss";
import partytown from "@astrojs/partytown";
import icon from "astro-icon";

const adminIndexRedirect = {
  name: "admin-index-redirect",
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      const pathname = new URL(request.url ?? "/", "http://localhost").pathname;
      if (pathname === "/admin" || pathname === "/admin/") {
        response.writeHead(302, { Location: "/admin/index.html" });
        response.end();
        return;
      }

      next();
    });
  },
};

export default defineConfig({
  vite: {
    plugins: [adminIndexRedirect],
  },
  markdown: {
    shikiConfig: {
      theme: "github-dark",
    },
  },
  integrations: [
    mdx(),
    purgecss({
      fontFace: true,
      variables: true,
    }),
    partytown({
      config: {
        forward: ["dataLayer.push"],
      },
    }),
    icon({
      iconDir: "src/icons",
    }),
  ],

  outDir: "build",

  build: {
    format: "preserve",
    inlineStylesheets: "never",
  },

  assets: {
    basePath: "/",
  },
});
