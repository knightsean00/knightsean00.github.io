import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

const fonts =
  "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Geist:wght@400;500;600" +
  "&family=Instrument+Serif:ital@0;1&display=swap";

const head = `<link rel="preconnect" href="https://fonts.googleapis.com">
		<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
		<link href="${fonts}" rel="stylesheet">`;

// Single source for the font links shared by every HTML entry
const sharedHead = (): Plugin => ({
  name: "shared-head",
  transformIndexHtml: { order: "pre", handler: (html) => html.replace("<!--shared-head-->", head) },
});

export default defineConfig({
  base: "/",
  plugins: [react(), sharedHead()],
  build: {
    outDir: "build",
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        projects: resolve(import.meta.dirname, "projects/index.html"),
        music: resolve(import.meta.dirname, "music/index.html"),
        404: resolve(import.meta.dirname, "404.html"),
      },
    },
  },
});
