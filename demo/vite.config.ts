import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite-plus";

// Demo app: `vp dev demo` serves these pages with live imports of ../src;
// `vp build demo` emits the static site into ../docs (GitHub Pages).
const inputs = Object.fromEntries(
  readdirSync(__dirname)
    .filter((file) => file.endsWith(".html"))
    .map((file) => [file.replace(/\.html$/, ""), resolve(__dirname, file)]),
);

export default defineConfig({
  base: "./",
  server: {
    watch: {
      // Poll instead of inotify: the machine-wide watcher budget is easily
      // exhausted by the editor + other dev servers (ENOSPC).
      usePolling: true,
      interval: 300,
    },
  },
  build: {
    outDir: "../docs",
    emptyOutDir: true,
    rollupOptions: { input: inputs },
  },
});
