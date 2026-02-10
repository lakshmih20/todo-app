import { useState, useEffect } from 'react';
import './App.css';


function App() {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem('tasks');
    return stored ? JSON.parse(stored) : [];
  });

    // Save tasks to localStorage whenever they change
    useEffect(() => {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const handleAddTask = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: trimmed, completed: false }
    ]);
    setInput('');
  };

  return (
    <div className="todo-app">
      <h1>Todo App</h1>
      <div className="todo-input">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a new task..."
          onKeyDown={e => { if (e.key === 'Enter') handleAddTask(); }}
        />
        <button onClick={handleAddTask}>Add</button>
      </div>
      <ul className="todo-list">
        {tasks.length === 0 && <li className="empty">No tasks yet.</li>}
        {tasks.map(task => (
          <li key={task.id} className={task.completed ? 'completed' : ''}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => {
                setTasks(tasks.map(t =>
                  t.id === task.id ? { ...t, completed: !t.completed } : t
                ));
              }}
            />
            {editingId === task.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      const trimmed = editText.trim();
                      if (trimmed) {
                        setTasks(tasks.map(t =>
                          t.id === task.id ? { ...t, text: trimmed } : t
                        ));
                        setEditingId(null);
                      }
                    } else if (e.key === 'Escape') {
                      setEditingId(null);
                    }
                  }}
                  autoFocus
                />
                <button
                  onClick={() => {
                    const trimmed = editText.trim();
                    if (trimmed) {
                      setTasks(tasks.map(t =>
                        t.id === task.id ? { ...t, text: trimmed } : t
                      ));
                      setEditingId(null);
                    }
                  }}
                  title="Save"
                >💾</button>
                <button onClick={() => setEditingId(null)} title="Cancel">✖️</button>
              </>
            ) : (
              <>
                <span
                  onDoubleClick={() => {
                    setEditingId(task.id);
                    setEditText(task.text);
                  }}
                  style={{ cursor: 'pointer' }}
                  title="Double-click to edit"
                >
                  {task.text}
                </span>
                <button
                  className="edit-btn"
                  onClick={() => {
                    setEditingId(task.id);
                    setEditText(task.text);
                  }}
                  title="Edit"
                >✏️</button>
              </>
            )}
            <button
              className="delete-btn"
              onClick={() => setTasks(tasks.filter(t => t.id !== task.id))}
              title="Delete"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
