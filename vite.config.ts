import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  base: "/",
  server: {
    host: "::",
    port: 8080,
  },
  build: {
    // The server build is only used by scripts/prerender.mjs.
    outDir: isSsrBuild ? "dist-ssr" : "dist",
    copyPublicDir: !isSsrBuild,
    rollupOptions: isSsrBuild
      ? {}
      : { output: { manualChunks: { "vendor-react": ["react", "react-dom", "react-router-dom"] } } },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
