// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://hifzh4n.github.io",
  base: "/astro-zen", // Change this to '/' if you are deploying to https://hifzh4n.github.io
  vite: {
    plugins: [tailwindcss()],
  },
});
