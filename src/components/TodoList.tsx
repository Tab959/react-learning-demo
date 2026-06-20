import type { Todo } from "../types";

interface TodoListProps {
  todos: Todo[];
  onToggleTodo: (id: number) => void;
  onDeleteTodo: (id: number) => void;
  onClearDone: () => void;
}

// TodoList 只负责展示任务列表。
// 它不直接维护 todos，而是通过 props 接收父组件的数据和操作函数。
export default function TodoList({
  todos,
  onToggleTodo,
  onDeleteTodo,
  onClearDone,
}: TodoListProps) {
  const doneCount = todos.filter((todo) => todo.done).length;

  return (
    <section className="todo-panel">
      <div className="todo-toolbar">
        <div>
          <h2>学习任务</h2>
          <p>
            共 {todos.length} 项，已完成 {doneCount} 项
          </p>
        </div>

        <button className="ghost-button" type="button" onClick={onClearDone}>
          清除已完成
        </button>
      </div>

      {todos.length === 0 ? (
        // 条件渲染：没有任务时显示空状态。
        <p className="empty-state">暂无任务，可以从左侧表单添加。</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            // key 是 React 渲染列表时用来识别每一项的稳定标识。
            // 不建议用数组下标做 key，因为删除、排序时容易造成渲染错位。
            <li className={todo.done ? "todo-item done" : "todo-item"} key={todo.id}>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => onToggleTodo(todo.id)}
              />
              <span>{todo.title}</span>
              <button type="button" onClick={() => onDeleteTodo(todo.id)}>
                删除
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
