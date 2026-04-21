import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.ico", "apple-touch-icon.png", "masked-icon.svg"],
      manifest: {
        name: "Ultimate Career Guidance",
        short_name: "CareerHub",
        description: "AI-powered career guidance for students",
        theme_color: "#8B8CF8",
        icons: [
          {
            src: "pwa-192x192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png"
          }
        ]
      }
    })
  ],
  server: {
    proxy: {
      "/api": "http://localhost:3003",
      "/socket.io": {
        target: "http://localhost:3003",
        ws: true
      }
    },
  },
  preview: {
    proxy: {
      "/api": "http://localhost:3003",
      "/socket.io": {
        target: "http://localhost:3003",
        ws: true
      }
    },
  },
});
