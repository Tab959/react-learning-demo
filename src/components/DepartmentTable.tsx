import { useCallback, useEffect, useState } from "react";

import {
  createDepartment,
  fetchDepartments,
} from "../api/departmentApi";
import type { Department } from "../api/departmentApi";


function formatDateTime(value: string | null): string {
  if (!value) {
    return "-";
  }

  return new Date(value).toLocaleString("zh-CN", { hour12: false });
}


// DepartmentTable 演示完整链路：React -> HTTP -> FastAPI -> MySQL -> React。
export default function DepartmentTable() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // useCallback 保持函数引用稳定，使下面 useEffect 的依赖关系明确。
  const loadDepartments = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const data = await fetchDepartments();
      // setDepartments 修改 state，React 会重新执行组件并渲染新表格。
      setDepartments(data);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "获取部门列表失败。";
      setErrorMessage(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // 空业务依赖表示组件挂载后加载一次；StrictMode 开发检查可能额外执行一次。
    void loadDepartments();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    // 阻止 form 默认刷新整个浏览器页面，改由 React 处理提交。
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMessage("请输入部门名称。");
      setSuccessMessage("");
      return;
    }

    try {
      setSaving(true);
      setErrorMessage("");
      setSuccessMessage("");

      await createDepartment({ name: trimmedName });
      setName("");
      setSuccessMessage(`部门“${trimmedName}”新增成功。`);

      // 新增成功后重新 GET，确保表格展示的是数据库当前真实数据。
      await loadDepartments();
    } catch (error) {
      const message = error instanceof Error ? error.message : "新增部门失败。";
      setErrorMessage(message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="user-section">
      <div className="section-heading">
        <p className="label">FASTAPI + MYSQL</p>
        <h2>部门数据管理</h2>
        <p>表格数据来自本地 tlias.dept；新增成功后会重新请求后端。</p>
      </div>

      <form className="department-form" onSubmit={handleSubmit}>
        <label htmlFor="department-name">部门名称</label>
        <div className="form-row">
          <input
            id="department-name"
            name="name"
            type="text"
            value={name}
            maxLength={10}
            placeholder="例如：研发部"
            autoComplete="off"
            onChange={(event) => setName(event.target.value)}
          />
          <button type="submit" disabled={saving}>
            {saving ? "正在新增..." : "新增部门"}
          </button>
        </div>
      </form>

      <div className="department-status" aria-live="polite">
        {loading ? <p className="info-text">正在加载部门数据...</p> : null}
        {errorMessage ? <p className="error-text">{errorMessage}</p> : null}
        {successMessage ? (
          <p className="success-text">{successMessage}</p>
        ) : null}
      </div>

      {!loading && departments.length === 0 && !errorMessage ? (
        <p className="empty-state">数据库中暂无部门。</p>
      ) : null}

      {departments.length > 0 ? (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>部门名称</th>
                <th>创建时间</th>
                <th>更新时间</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((department) => (
                <tr key={department.id}>
                  <td>{department.id}</td>
                  <td>{department.name}</td>
                  <td>{formatDateTime(department.create_time)}</td>
                  <td>{formatDateTime(department.update_time)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}

