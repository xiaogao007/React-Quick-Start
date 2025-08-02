# 极简 Todo 应用

本项目是一个使用 **React 19**、**TypeScript** 和 **Vite** 构建的极简 Todo 应用示例，包含基本的添加、切换完成状态功能。

## 目录结构

```
├── public/
├── src/
│   ├── App.tsx           # 应用主入口，包含 Todo 逻辑
│   ├── App.css           # 应用样式
│   ├── main.tsx          # React 挂载入口
│   ├── components/
│   │   ├── TodoInput.tsx # 输入新任务组件
│   │   ├── TodoList.tsx  # 任务列表组件
│   │   └── TodoItem.tsx  # 单个任务项组件
│   └── ...
├── index.html
├── package.json
└── ...
```

## 启动方式

1. 安装依赖

   ```sh
   npm install
   ```

2. 启动开发服务器

   ```sh
   npm run dev
   ```

3. 访问 [http://localhost:5173](http://localhost:5173) 查看效果

## 构建生产包

```sh
npm run build
```

## 主要依赖

- react@19
- react-dom@19
- typescript
- vite

## 代码亮点

- 使用函数组件和 hooks（useState）
- 组件拆分清晰，易于维护
- 支持任务添加与完成状态切换

## 相关文件

- 应用入口：[src/App.tsx](src/App.tsx)
- 输入组件：[src/components/TodoInput.tsx](src/components/TodoInput.tsx)
- 列表组件：[src/components/TodoList.tsx](src/components/TodoList.tsx)
- 单项组件：[src/components/TodoItem.tsx](src/components/TodoItem.tsx)

---

> 本项目为 React + TypeScript + Vite 极简模板，适合初学者快速
