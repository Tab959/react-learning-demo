import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import DepartmentTable from "./components/DepartmentTable";
import type { Todo } from "./types";

const initialTodos: Todo[] = [
  { id: 1, title: "理解 JSX 和组件", done: true },
  { id: 2, title: "掌握 useState 管理状态", done: false },
  { id: 3, title: "用 props 做父子组件通信", done: false },
];

export default function App() {
  // App 是父组件，它持有 todos 这份核心状态。
  // 子组件 TodoForm 和 TodoList 都通过 props 与 App 通信。
  const [todos, setTodos] = useState(initialTodos);

  function addTodo(title: string) {
    const nextTodo = {
      id: Date.now(),
      title,
      done: false,
    };

    // React 状态更新推荐创建新数组，不直接修改旧数组。
    setTodos((currentTodos) => [nextTodo, ...currentTodos]);
  }

  function toggleTodo(id: number) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  function deleteTodo(id: number) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  }

  function clearDoneTodos() {
    setTodos((currentTodos) => currentTodos.filter((todo) => !todo.done));
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <div>
          <p className="label">REACT STARTER</p>
          <h1>从前端三件套过渡到 React</h1>
          <p>
            React 的核心不是替代 HTML、CSS、JavaScript，而是用组件和状态管理组织复杂页面。
            下面的例子复用了你已经学过的任务列表和接口表格。
          </p>
        </div>
      </header>

      <section className="concept-grid">
        <article>
          <h2>组件</h2>
          <p>把页面拆成小模块，例如 TodoForm、TodoList、DepartmentTable。</p>
        </article>
        <article>
          <h2>状态</h2>
          <p>用 useState 保存会变化的数据，例如任务列表、输入框内容、加载状态。</p>
        </article>
        <article>
          <h2>副作用</h2>
          <p>用 useEffect 处理请求接口这类不属于纯渲染的逻辑。</p>
        </article>
      </section>

      <section className="demo-grid">
        <TodoForm onAddTodo={addTodo} />
        <TodoList
          todos={todos}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
          onClearDone={clearDoneTodos}
        />
      </section>

      <DepartmentTable />
    </main>
  );
}
