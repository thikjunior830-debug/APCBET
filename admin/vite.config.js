import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    strictPort: true,
    proxy: {
      "/api/admin": "http://localhost:5000"
    }
  },
  preview: {
    port: 5174,
    strictPort: true
  }
});
