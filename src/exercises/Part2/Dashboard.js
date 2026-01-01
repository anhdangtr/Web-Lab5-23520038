// src/exercises/Part2/Dashboard.js
import React, { useState, useMemo, useCallback } from 'react';

const ListItem = React.memo(({ item, onDelete }) => {
  console.log(`Rendering: ${item.name}`);
  return (
    <li>
      {item.name} <button onClick={() => onDelete(item.id)}>Delete</button>
    </li>
  );
});

export default function Dashboard() {
  const [items, setItems] = useState([...Array(5).keys()].map(i => ({ id: i, name: `Item ${i}` })));
  const [darkTheme, setDarkTheme] = useState(false);

  // Ex 2.1: Ghi nhớ việc sắp xếp danh sách [cite: 53]
  const sortedItems = useMemo(() => {
    console.log('Sorting items...');
    return [...items].sort((a, b) => b.id - a.id);
  }, [items]);

  // Ex 2.2: Ổn định reference của hàm xóa [cite: 63]
  const handleDelete = useCallback((id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []);

  return (
    <div style={{ background: darkTheme ? '#333' : '#fff', color: darkTheme ? '#fff' : '#000' }}>
      <button onClick={() => setDarkTheme(!darkTheme)}>Toggle Theme</button> [cite: 51]
      <ul>
        {sortedItems.map(item => (
          <ListItem key={item.id} item={item} onDelete={handleDelete} />
        ))}
      </ul>
    </div>
  );
}