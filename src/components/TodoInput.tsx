import { useState, KeyboardEvent } from 'react';

type Props = { onAdd: (text: string) => void };

export default function TodoInput({ onAdd }: Props) {
  const [val, setVal] = useState('');
  const handleKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && val.trim()) {
      onAdd(val.trim());
      setVal('');
    }
  };
  return (
    <input
      placeholder="按回车添加"
      value={val}
      onChange={e => setVal(e.target.value)}
      onKeyDown={handleKey}
      style={{ width: '100%', padding: 8 }}
    />
  );
}