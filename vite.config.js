import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  oxc: {
    jsx: {
      runtime: "classic"
    }
  },
  build: {
    outDir: "dist",
    emptyOutDir: true
  },
  optimizeDeps: {
    rolldownOptions: {
      loader: { ".js": "jsx" },
    },
  },
});
