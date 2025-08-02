import './App.css'
import { useState } from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';

export type Todo = { id: number; text: string; done: boolean };

function App() {
  const [list, setList] = useState<Todo[]>([]);

  const addTodo = (text: string) =>
    setList([...list, { id: Date.now(), text, done: false }]);

  const toggleTodo = (id: number) =>
    setList(list.map(t => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
      <h2>极简 Todo</h2>
      <TodoInput onAdd={addTodo} />
      <TodoList todos={list} onToggle={toggleTodo} />
    </div>
  );
}

export default App;