import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// npm run build          -> dist/          : version web (site, serveur)
// npm run build:offline  -> dist-offline/  : un seul fichier index.html, s'ouvre d'un double-clic sans internet
export default defineConfig(({ mode }) => {
  const offline = mode === "offline";
  return {
    base: "./",
    plugins: offline ? [viteSingleFile()] : [],
    build: {
      outDir: offline ? "dist-offline" : "dist",
      emptyOutDir: true,
      chunkSizeWarningLimit: 1500,
    },
    server: { host: true },
    preview: { host: true },
  };
});
