
import React from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, updateStatus, editTask }) {
  return (
    <div className="task-list">
      <h3>My Tasks</h3>

      {tasks.length === 0 ? (
        <p className="empty-message">
          No tasks available. Add a new task!
        </p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            updateStatus={updateStatus}
            editTask={editTask}
          />
        ))
      )}
    </div>
  );
}

export default TaskList;
