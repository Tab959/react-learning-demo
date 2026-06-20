import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

// document.getElementById("root") 找到 index.html 里的 <div id="root"></div>。
const rootElement = document.getElementById("root");

// createRoot 是 React 18+ 的应用启动方式。
// 可以理解为：把 React 应用绑定到真实 DOM 的 root 节点上。
if (!rootElement) {
  throw new Error("未找到 root 挂载节点，请检查 index.html 中是否存在 id=\"root\" 的元素。");
}

const root = createRoot(rootElement);

// <App /> 是 JSX 写法，表示渲染 App 组件。
// React.StrictMode 会在开发环境做额外检查，帮助发现不规范写法。
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
