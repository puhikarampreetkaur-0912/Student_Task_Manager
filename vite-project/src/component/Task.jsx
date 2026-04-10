import { useState, useEffect } from "react";
import { FaTrash, FaCheck } from "react-icons/fa";
import "./Task.css";

function Task() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (text.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: text.trim(),
      priority,
      completed: false,
      date: new Date().toLocaleDateString(),
    };

    setTasks([...tasks, newTask]);
    setText("");
    setPriority("Medium");
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  };

  const toggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchSearch = task.text
      .toLowerCase()
      .includes(search.toLowerCase());

    if (filter === "Completed") return task.completed && matchSearch;
    if (filter === "Pending") return !task.completed && matchSearch;
    return matchSearch;
  });

  return (
    <div className="container">
      <h1>Smart Task Manager</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button onClick={addTask}>Add</button>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search task..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Completed</option>
          <option>Pending</option>
        </select>
      </div>

      {filteredTasks.length > 0 ? (
        <table className="task-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredTasks.map((task) => (
              <tr
                key={task.id}
                className={task.completed ? "completed-row" : ""}
              >
                <td>{task.text}</td>

                <td>
                  <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </td>

                <td>{task.completed ? "Done" : "Pending"}</td>

                <td>{task.date}</td>

                <td className="actions">
                  <FaCheck onClick={() => toggleTask(task.id)} />
                  <FaTrash onClick={() => deleteTask(task.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="no-task">No tasks found</p>
      )}
    </div>
  );
}

export default Task;