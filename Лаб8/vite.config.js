import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    cssMinify: false,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        booking: resolve(import.meta.dirname, "booking.html"),
      },
    },
  },
});
