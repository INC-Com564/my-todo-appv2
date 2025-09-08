import React, { useEffect, useState } from 'react';
import { scanTodos, createTodo, updateTodo, deleteTodo } from './dynamo';
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './App.scss'

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    console.log('AWS Region:', import.meta.env.VITE_APP_AWS_REGION); // Verification: should log 'us-east-1'
    async function fetchTodos() {
      const items = await scanTodos();
      setTodos(items);
    }
    fetchTodos();
  }, []);

  const handleAdd = async () => {
    if (!input.trim()) return;
    const newTodo = {
      id: Date.now().toString(),
      text: input,
      completed: false,
    };
    await createTodo(newTodo);
    setTodos((prev) => [...prev, newTodo]);
    setInput('');
  };

  const handleUpdate = async (id, currentCompleted) => {
    const updated = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !currentCompleted } : todo
    );
    setTodos(updated);
    await updateTodo({ id, text: updated.find(t => t.id === id).text, completed: !currentCompleted });
  };

  const handleDelete = async (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
    await deleteTodo(id);
  };

  return (
    <>
    <div className='section-four'>
    <div className='section-one'>
<Card style={{ width: '24rem', margin: '2rem auto' }}>
  <Card.Body>
    <Card.Title>Todo List</Card.Title>
    <h1>Vite + React + SCSS</h1>
    <div style={{ margin: '1rem 0' }}>
      <div className='section-five'>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a todo"
        />
        <Button variant="primary" onClick={handleAdd}>Add</Button>
      </div>
    </div>
    <div className='section-six'>
    <ul>
      {todos.map(todo => (
        <li key={todo.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => handleUpdate(todo.id, todo.completed)}
          />
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>{todo.text}</span>
          <div className='section-two'>
            <button onClick={() => handleDelete(todo.id)} style={{ color: 'red', marginLeft: 8 }}>×</button>
          </div>
        </li>
      ))}
    </ul>
    </div>
    </Card.Body>
        </Card>
      </div>
    </div>
  </>
  )
}

export default App
