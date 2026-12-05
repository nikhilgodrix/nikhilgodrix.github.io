import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// The source page is app.html. `npm run build` writes the finished site to dist/ and
// copies it to the repo root (index.html, assets/), which GitHub Pages serves.
const devRoot: Plugin = {
  name: "serve-app-html",
  configureServer(server) {
    server.middlewares.use((req: { url?: string }, _res: unknown, next: () => void) => { if (req.url === "/" || req.url === "/index.html") req.url = "/app.html"; next(); });
  },
};

// base "./" so the built site works from any folder or sub-path.
export default defineConfig({
  plugins: [react(), devRoot],
  base: "./",
  server: { port: 5190 },
  build: { rollupOptions: { input: "app.html" } },
});
