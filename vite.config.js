// frontend/vite.config.js

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
// 1. Import the PWA plugin
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  // 2. Add the VitePWA plugin to your plugins array
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate", // Automatically updates the app when new content is available
      injectRegister: "auto",
      workbox: {
        // This caches files from your 'dist' folder after you run 'npm run build'
        globPatterns: ["**/*.{js,css,html,ico,png,svg}"],
      },
      // This is the manifest for your PWA, which controls how it looks when installed
      manifest: {
        name: "LumaLink Uganda",
        short_name: "LumaLink",
        description:
          "Empowering Ugandan youth with skills, jobs, and mentorship.",
        theme_color: "#FCDC04", // Ugandan Yellow
        background_color: "#111827", // Dark background
        icons: [
          {
            src: "pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
