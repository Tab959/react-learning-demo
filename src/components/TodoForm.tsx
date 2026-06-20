import { useState } from "react";
import type { FormEvent } from "react";

interface TodoFormProps {
  onAddTodo: (title: string) => void;
}

// TodoForm 是一个子组件，只负责“输入任务并提交”。
// props 是父组件传进来的参数。这里通过解构拿到 onAddTodo。
export default function TodoForm({ onAddTodo }: TodoFormProps) {
  // useState 是 React 的状态 Hook。
  // inputValue 是当前输入框内容，setInputValue 用来修改它。
  const [inputValue, setInputValue] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // 阻止浏览器默认表单提交，否则页面会刷新。
    event.preventDefault();

    const title = inputValue.trim();
    if (!title) {
      setMessage("请输入任务名称。");
      return;
    }

    // 调用父组件传下来的函数，把新任务标题交给父组件处理。
    onAddTodo(title);

    // 清空输入框和提示。
    setInputValue("");
    setMessage("添加成功。");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label htmlFor="todo-input">添加一个 React 学习任务</label>

      <div className="form-row">
        <input
          id="todo-input"
          value={inputValue}
          maxLength={30}
          placeholder="例如：理解 useState"
          // 受控组件：输入框显示什么，由 React state 决定。
          // 用户输入时触发 onChange，再通过 setInputValue 更新 state。
          onChange={(event) => setInputValue(event.target.value)}
        />
        <button type="submit">添加</button>
      </div>

      <p className={message === "添加成功。" ? "message success" : "message"}>
        {message}
      </p>
    </form>
  );
}
