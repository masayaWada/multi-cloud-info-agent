import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// /api をバックエンドへ転送する（react-scripts の package.json の "proxy" と同じ）。
// Docker では API_PROXY_TARGET でバックエンドのコンテナを指す
const proxy = { "/api": process.env.API_PROXY_TARGET || "http://localhost:5001" };

export default defineConfig({
  plugins: [react()],
  // react-scripts と同じ build/ に出力する
  build: { outDir: "build" },
  server: {
    port: 3000,
    // Docker のコンテナの外からも開けるように
    host: true,
    proxy,
  },
  // npm run preview（build/ の確認）でも同じく転送する
  preview: { proxy },
});
