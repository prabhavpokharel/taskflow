
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/tasks")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load tasks");
        return response.json();
      })
      .then(setTasks)
      .catch((err) => setError(err.message));
  }, []);

  const completed = tasks.filter(task => task.completed).length;

  return (
    <main className="dashboard">
      <h1>TaskFlow</h1>
      <p>Your personal task dashboard</p>

      <section className="stats">
        <div>
          <h2>{tasks.length}</h2>
          Total Tasks
        </div>
        <div>
          <h2>{completed}</h2>
          Completed
        </div>
        <div>
          <h2>{tasks.length - completed}</h2>
          Pending
        </div>
      </section>

      <h2>My Tasks</h2>

      {error && <p>{error}</p>}

      {tasks.map(task => (
        <div className="task" key={task.id}>
          <span>{task.title}</span>
          <span className={task.completed ? "done" : "pending"}>
            {task.completed ? "Completed" : "Pending"}
          </span>
        </div>
      ))}
    </main>
  );
}

export default App;
