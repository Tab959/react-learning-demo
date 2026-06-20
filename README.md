# React 入门 Demo

这个目录是一个最小 React + Vite 项目，用来从 HTML/CSS/JavaScript 过渡到 React。

## 运行方式

先安装依赖：

```powershell
npm install
```

启动开发服务器：

```powershell
npm run dev
```

然后打开终端输出的地址，通常是：

```text
http://127.0.0.1:5173
```

## 文件说明

- `index.html`：只保留 React 挂载点 `<div id="root"></div>`。
- `src/main.tsx`：React 应用入口，把 `<App />` 渲染到 `root`。
- `src/App.tsx`：父组件，集中管理任务列表状态。
- `src/components/TodoForm.tsx`：子组件，演示表单受控组件和提交事件。
- `src/components/TodoList.tsx`：子组件，演示 props、列表渲染、条件渲染。
- `src/components/UserTable.tsx`：演示组件加载后请求接口并渲染表格。
- `src/api/mockApi.ts`：模拟后端接口。
- `src/types.ts`：公共 TypeScript 类型，例如任务 `Todo`。
- `src/styles.css`：普通 CSS 样式。

## 和前端三件套的对应关系

| 三件套写法 | React 写法 | 说明 |
| --- | --- | --- |
| HTML 写页面结构 | JSX 写组件结构 | JSX 最终也会变成 DOM |
| JS querySelector 找节点 | React 通过 state 驱动页面 | 少直接操作 DOM |
| innerHTML / append 更新页面 | setState 后自动重新渲染 | 数据变了，UI 自动跟着变 |
| 表单 input.value | 受控组件 value + onChange | 输入框内容由 React state 管 |
| 手写事件监听 addEventListener | JSX 上写 onClick / onSubmit | 事件绑定写在组件结构上 |
| fetch 后 append 表格行 | fetch 后 setUsers，再 map 渲染 | 先改数据，再由 React 渲染 |

## JSX 和 TSX 的区别

这个项目已经改成 TSX：

- `.jsx`：JavaScript + JSX，只检查运行时错误。
- `.tsx`：TypeScript + JSX，能在开发阶段检查 props、state、接口数据字段类型。

例如 `TodoList` 的 props 会被声明成：

```ts
interface TodoListProps {
  todos: Todo[];
  onToggleTodo: (id: number) => void;
  onDeleteTodo: (id: number) => void;
  onClearDone: () => void;
}
```

如果父组件传错字段或函数参数类型，TypeScript 会在构建前报错。

## React 核心概念

1. 组件：把页面拆成函数，例如 `TodoForm`、`TodoList`、`UserTable`。
2. props：父组件传给子组件的数据或函数。
3. state：组件内部会变化的数据，用 `useState` 保存。
4. effect：组件渲染后要做的副作用，用 `useEffect`，例如请求接口。
5. JSX/TSX：在 JS/TS 文件里写类似 HTML 的结构。

## 真实后端接口怎么替换

现在的 `src/api/mockApi.ts` 是模拟接口：

```js
export function fetchUsers() {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({ code: 200, message: "success", data: mockUsers });
    }, 600);
  });
}
```

真实项目可替换成：

```js
export async function fetchUsers() {
  const response = await fetch("http://localhost:8080/api/users");
  return response.json();
}
```

如果前端是 `5173` 端口，后端是 `8080` 端口，后端通常需要配置 CORS。
