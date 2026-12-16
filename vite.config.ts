import fs from "fs";
import path from "path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function projectLogosPlugin(): Plugin {
  const virtualModuleId = "virtual:project-logos";
  const resolvedId = `\0${virtualModuleId}`;
  const publicDir = path.resolve(import.meta.dirname, "public");
  const logosDir = path.join(publicDir, "logos");

  const getAvailable = () => {
    if (!fs.existsSync(logosDir)) return [];
    return fs
      .readdirSync(logosDir, { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => `/logos/${entry.name}`);
  };

  return {
    name: "project-logos-manifest",
    resolveId(id) {
      if (id === virtualModuleId) return resolvedId;
    },
    load(id) {
      if (id === resolvedId) {
        return `export const AVAILABLE_LOGOS = new Set(${JSON.stringify(getAvailable())});`;
      }
    },
    configureServer(server) {
      server.watcher.add(publicDir);
      const reloadIfLogos = (filePath: string) => {
        if (filePath.includes(`${path.sep}logos`)) {
          const mod = server.moduleGraph.getModuleById(resolvedId);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
            server.ws.send({ type: "full-reload" });
          }
        }
      };
      server.watcher.on("add", reloadIfLogos);
      server.watcher.on("unlink", reloadIfLogos);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), projectLogosPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
