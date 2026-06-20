import { useEffect, useState } from "react";
import { fetchUsers } from "../api/mockApi";
import type { User } from "../api/mockApi";

// UserTable 演示：组件加载后请求接口，再把接口数据渲染成表格。
export default function UserTable() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // useEffect 适合处理“渲染之后”的副作用，比如请求接口、订阅事件、操作浏览器 API。
    // 这里的空依赖数组 [] 表示只在组件首次挂载后执行一次。
    async function loadUsers() {
      try {
        setLoading(true);
        setErrorMessage("");

        const result = await fetchUsers();
        if (result.code !== 200) {
          setErrorMessage(result.message || "接口返回异常。");
          return;
        }

        setUsers(result.data);
      } catch (error) {
        // strict 模式下 catch 到的 error 类型是 unknown。
        // 先判断它是不是 Error，再读取 message，避免把任意值当成 Error 对象。
        const message = error instanceof Error ? error.message : "请求失败。";
        setErrorMessage(message);
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  return (
    <section className="user-section">
      <div className="section-heading">
        <p className="label">API DATA</p>
        <h2>模拟后端数据渲染表格</h2>
        <p>
          这里的写法对应真实项目中的 fetch 接口、解析 JSON、把 DTO 数组渲染成表格。
        </p>
      </div>

      {loading ? <p className="info-text">正在加载用户数据...</p> : null}
      {errorMessage ? <p className="error-text">{errorMessage}</p> : null}

      {!loading && !errorMessage ? (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>用户名</th>
                <th>角色</th>
                <th>部门</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.username}</td>
                  <td>{user.role}</td>
                  <td>{user.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}
