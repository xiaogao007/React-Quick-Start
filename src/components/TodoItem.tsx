import type { Todo } from '../App';

type Props = { todo: Todo; onToggle: (id: number) => void };

export default function TodoItem({ todo, onToggle }: Props) {
  return (
    <li
      style={{
        cursor: 'pointer',
        textDecoration: todo.done ? 'line-through' : 'none',
      }}
      onClick={() => onToggle(todo.id)}
    >
      {todo.text}
    </li>
  );
}