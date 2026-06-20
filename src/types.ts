// 公共类型放在独立文件里，多个组件都能复用。
// 这里的 Todo 类型对应任务列表中的一条任务数据。
export interface Todo {
  id: number;
  title: string;
  done: boolean;
}
