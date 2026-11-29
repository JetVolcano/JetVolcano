import { resolve } from "path";

import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: {
    enabled: true,
    timeline: {
      enabled: true,
    },
  },
  modules: ["@nuxt/ui", "@nuxt/icon", "@nuxt/fonts", "nuxt-viewport", "@pinia/nuxt", "@comark/vue"],
  icon: {
    collections: ["lucide", "simple-icons", "catppuccin"],
    clientBundle: {
      scan: true,
    },
    customCollections: [
      {
        prefix: "website",
        dir: resolve("./app/assets/icons"),
      },
    ],
  },
  css: ["~/assets/css/main.css"],
  fonts: {
    provider: "google",
    families: [
      {
        name: "Maple Mono",
        src: "/fonts/maple-mono.woff2",
        weight: "400",
        style: "normal",
        global: true,
      },
    ],
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      entries: [
        "@shikijs/themes/horizon",
        "@shikijs/thems/horizon-bright",
        "comark",
        "comark/plugins/shiki",
      ],
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: true,
          minify: true,
        },
      },
    },
  },
  app: {
    head: {
      title: "JetVolcano's Website",
      htmlAttrs: {
        lang: "en",
      },
    },
  },
  nitro: {
    serverAssets: [
      {
        baseName: "content",
        dir: resolve("./content"),
      },
    ],
  },
});
