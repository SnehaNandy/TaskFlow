
function TaskList({ tasks, onDelete, onEdit }) {
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div key={task._id} className="task-card">
          <div className="task-info">
            <h3>{task.title}</h3>

            {task.dueDate && (
              <small className="task-due-date">
                Due:{" "}
                {new Date(task.dueDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  timeZone: "UTC"
                })}
              </small>
            )}
          </div>

          <div className="task-details">
            <span className={`priority ${task.priority.toLowerCase()}`}>
              {task.priority}
            </span>

            <span>{task.status}</span>
          </div>

          <div className="task-actions">
            <button
              onClick={() => onEdit(task)}
              className="edit-btn"
            >
              Edit
            </button>

            <button
              onClick={() => onDelete(task._id)}
              className="delete-btn"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
