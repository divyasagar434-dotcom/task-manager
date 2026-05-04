import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([]);

  const API = "http://localhost:3000";

  const fetchTasks = async () => {
    const res = await axios.get(`${API}/tasks/tasks`);
    setTasks(Array.isArray(res.data) ? res.data : []);
  };

  const addTask = async () => {
    if (!title) return;
    await axios.post(`${API}/tasks/task`, {
      title,
      status: "Pending"
    });
    setTitle("");
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container">
      <h1>📝 Task Manager</h1>

      <div className="input-box">
        <input
          value={title}
          placeholder="Enter your task..."
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="task-list">
        {tasks.length === 0 ? (
          <p className="empty">No tasks yet 🚀</p>
        ) : (
          tasks.map((t, i) => (
            <div className="task-card" key={i}>
              <span>{t.title}</span>
              <span className="status">{t.status}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;