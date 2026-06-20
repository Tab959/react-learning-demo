// 这个文件模拟后端接口。
// 真实项目里，你可以把 setTimeout + 固定数据替换成 fetch("/api/users")。

// interface 是 TypeScript 的类型声明。
// 它不会出现在浏览器运行时代码里，只用于开发和编译阶段检查数据结构。
export interface User {
  id: number;
  username: string;
  role: string;
  department: string;
}

interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

const mockUsers: User[] = [
  { id: 1001, username: "zhangsan", role: "admin", department: "平台研发部" },
  { id: 1002, username: "lisi", role: "developer", department: "业务中台组" },
  { id: 1003, username: "wangwu", role: "tester", department: "质量保障组" },
];

export function fetchUsers(): Promise<ApiResponse<User[]>> {
  // Promise 表示异步结果；这里用 600ms 延迟模拟网络请求。
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        code: 200,
        message: "success",
        data: mockUsers,
      });
    }, 600);
  });
}
