import type { Todo } from '../App';
import TodoItem from './TodoItem';

type Props = { todos: Todo[]; onToggle: (id: number) => void };

export default function TodoList({ todos, onToggle }: Props) {
  if (!todos.length) return <p>暂无任务～</p>;
  return (
    <ul>
      {todos.map(t => (
        <TodoItem key={t.id} todo={t} onToggle={onToggle} />
      ))}
    </ul>
  );
}