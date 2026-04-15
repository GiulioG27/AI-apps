import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:3000",

      //any request to /api/hello will be automatically forwarded to http://localhost/3000/api/hello
    },
  },
});
