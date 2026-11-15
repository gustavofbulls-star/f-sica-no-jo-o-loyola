import { defineConfig } from "vite";
import { resolve } from "node:path";

// Builds the Paintball do Loyola module as one lazily-loaded ES module.
// The host game imports /pb/paintball.js only when the player enters the portal,
// so the normal school never downloads or runs any paintball code.
export default defineConfig({
  root: resolve(__dirname),
  publicDir: false,
  build: {
    outDir: resolve(__dirname, "../public/pb"),
    emptyOutDir: false,
    target: "es2020",
    minify: true,
    sourcemap: false,
    lib: {
      entry: resolve(__dirname, "src/main.ts"),
      formats: ["es"],
      fileName: () => "paintball.js",
    },
    rollupOptions: { output: { codeSplitting: false } as never },
  },
});
