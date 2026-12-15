
import React, { useState, useEffect } from "react";
import "./App.css";
import { checkStatus, addTask, getTasks } from "./service/apiService";

function App() {
  const [tasks, setTasks] = useState([]);

  const [taskName, setTaskName] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Pending");

  // Check backend connection
  const doCheckServerStatus = async () => {
    try {
      const result = await checkStatus();
      console.log("Task Manager connected successfully!");
      console.log(result.data);
    } catch (error) {
      console.error("Server connection failed", error);
    }
  };

  // Fetch tasks from MongoDB
  const fetchTasks = async () => {
    try {
      const response = await getTasks();
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    doCheckServerStatus();
    fetchTasks();
  }, []);

  // Reset form
  const resetForm = () => {
    setTaskName("");
    setDescription("");
    setDueDate("");
    setPriority("Medium");
    setStatus("Pending");
  };

  // Add task to MongoDB
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!taskName.trim() || !description.trim() || !dueDate) {
      alert("Please fill all the fields");
      return;
    }

    const taskData = {
      taskId: Date.now(),
      title: taskName,
      description: description,
      dueDate: dueDate,
      priority: priority,
      status: status
    };

    try {
      await addTask(taskData);

      alert("Task added successfully!");

      await fetchTasks();
      resetForm();

    } catch (error) {
      console.error("Error saving task:", error);
      alert("Unable to save task. Check backend connection.");
    }
  };

  return (
    <div className="App">

      <header className="header">
        <h1>Task Management System</h1>
        <p>Organize your work and manage your daily tasks</p>
      </header>

      <main className="container">

        <section className="form-section">

          <h2>Add New Task</h2>

          <form onSubmit={handleSubmit}>

            <label>Task Name</label>
            <input
              type="text"
              placeholder="Enter task name"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
            />

            <label>Task Description</label>
            <textarea
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
            />

            <label>Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <label>Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <label>Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <div className="form-buttons">
              <button type="submit" className="add-btn">
                Add Task
              </button>
            </div>

          </form>
        </section>

        <section className="summary">

          <div className="summary-card">
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="summary-card">
            <h3>
              {tasks.filter(t => t.status === "Pending").length}
            </h3>
            <p>Pending</p>
          </div>

          <div className="summary-card">
            <h3>
              {tasks.filter(t => t.status === "In Progress").length}
            </h3>
            <p>In Progress</p>
          </div>

          <div className="summary-card">
            <h3>
              {tasks.filter(t => t.status === "Completed").length}
            </h3>
            <p>Completed</p>
          </div>

        </section>

        <section className="task-section">

          <h2>My Tasks</h2>

          {tasks.length === 0 ? (
            <p className="empty">
              No tasks added yet. Add your first task!
            </p>
          ) : (

            <div className="task-grid">

              {tasks.map((task) => (

                <div className="task-card" key={task._id}>

                  <h3>{task.title}</h3>

                  <p>{task.description}</p>

                  <p>
                    <strong>Due Date:</strong> {task.dueDate}
                  </p>

                  <p>
                    <strong>Priority:</strong>{" "}
                    <span className={`priority ${(task.priority || "Medium").toLowerCase()}`}>
                      {task.priority || "Medium"}
                    </span>
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    <span className="status">
                      {task.status}
                    </span>
                  </p>

                </div>

              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  );
}

export default App;
