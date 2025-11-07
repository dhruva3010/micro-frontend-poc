import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Set up Module Federation', completed: true },
    { id: 2, text: 'Create host application', completed: true },
    { id: 3, text: 'Create remote apps', completed: true },
  ]);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
      setNewTask('');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="remote-app-2">
      <div className="card">
        <h2>⚡ Remote Application 2</h2>
        <p className="description">
          This is another micro frontend loaded from port 3002 using Module Federation
        </p>

        <div className="todo-section">
          <h3>Task Manager Demo</h3>
          <div className="input-group">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              placeholder="Add a new task..."
            />
            <button onClick={addTask}>Add Task</button>
          </div>

          <ul className="task-list">
            {tasks.map(task => (
              <li key={task.id} className={task.completed ? 'completed' : ''}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <span>{task.text}</span>
                <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                  🗑️
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="info-section">
          <h3>Capabilities:</h3>
          <ul>
            <li>🚀 Runs on independent port (3002)</li>
            <li>🔗 Connected via Module Federation</li>
            <li>💾 Maintains own state independently</li>
            <li>🎨 Custom styling and components</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
