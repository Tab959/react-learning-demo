// 这里是真实 HTTP 客户端，代替原来的 setTimeout 模拟接口。
// 浏览器请求 /api/departments，开发环境下由 Vite 代理转发给 FastAPI。

export interface Department {
  id: number;
  name: string;
  create_time: string | null;
  update_time: string | null;
}

export interface DepartmentCreate {
  name: string;
}

interface FastApiValidationError {
  msg?: string;
}

interface FastApiErrorBody {
  // FastAPI 的 HTTPException 返回字符串 detail；Pydantic 校验失败时返回数组。
  detail?: string | FastApiValidationError[];
}


async function readErrorMessage(
  response: Response,
  fallbackMessage: string,
): Promise<string> {
  try {
    const body = (await response.json()) as FastApiErrorBody;

    if (typeof body.detail === "string") {
      return body.detail;
    }

    if (Array.isArray(body.detail)) {
      const messages = body.detail
        .map((item) => item.msg)
        .filter((message): message is string => Boolean(message));

      if (messages.length > 0) {
        return messages.join("；");
      }
    }
  } catch {
    // 响应体不是 JSON 时，继续使用调用方提供的通用错误信息。
  }

  return fallbackMessage;
}


export async function fetchDepartments(): Promise<Department[]> {
  // fetch 返回 Promise；await 等待 FastAPI 返回 HTTP 响应。
  const response = await fetch("/api/departments");

  if (!response.ok) {
    const message = await readErrorMessage(response, "获取部门列表失败。");
    throw new Error(message);
  }

  return (await response.json()) as Department[];
}


export async function createDepartment(
  payload: DepartmentCreate,
): Promise<Department> {
  const response = await fetch("/api/departments", {
    method: "POST",
    headers: {
      // 告诉 FastAPI 请求体是 JSON，对应后端的 Pydantic DTO。
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = await readErrorMessage(response, "新增部门失败。");
    throw new Error(message);
  }

  return (await response.json()) as Department;
}

