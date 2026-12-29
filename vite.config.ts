import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    target: "es2022",
    cssMinify: "lightningcss",
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes("node_modules/react")) return "vendor-react";
          if (id.includes("node_modules/embla-carousel")) return "vendor-embla";
        },
      },
    },
  },
  lint: {
    ignorePatterns: ["node_modules/**", "dist/**", "public/**"],
  },
  fmt: {
    ignorePatterns: ["README.md", "node_modules/**", "dist/**", "public/**"],
  },
});
