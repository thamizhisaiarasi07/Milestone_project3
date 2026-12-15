import React from "react";

function TaskItem({ task, deleteTask, updateStatus, editTask }) {
  return (
    <div className="task-item">
      <div>
        <h4>{task.title}</h4>
        <p>{task.description}</p>
        <p>
          <strong>Due Date:</strong> {task.dueDate}
        </p>
        <span className="priority">{task.priority}</span>
      </div>

      <div className="task-actions">
        <label>
          Status:
          <select
            value={task.status}
            onChange={(e) => updateStatus(task.id, e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </label>

        <button onClick={() => editTask(task)}>Edit</button>
        <button onClick={() => deleteTask(task.id)}>Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;