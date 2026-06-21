import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite 配置文件。
// 使用 @vitejs/plugin-react 后，Vite 会按现代 React 方式编译 JSX。
// 这样组件文件里只要写 JSX，不需要每个文件都额外 import React。
export default defineConfig({
  plugins: [react()],
  server: {
    // 浏览器请求 /api 时，Vite 在开发环境把请求转发到 FastAPI。
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8000",
        changeOrigin: true,
      },
    },
  },
});
