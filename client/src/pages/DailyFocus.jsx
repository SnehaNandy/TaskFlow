
function DailyFocus({ tasks, onComplete }) {
  // Get today's date in YYYY-MM-DD format
  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  // Get date from a task
    const getDate = (task) => {
        if (!task.dueDate) return null;

        const date = new Date(task.dueDate);

        return [
            date.getUTCFullYear(),
            String(date.getUTCMonth() + 1).padStart(2, "0"),
            String(date.getUTCDate()).padStart(2, "0")
        ].join("-");
    };
  // Today's tasks
  const todayTasks = tasks.filter(
    (task) => getDate(task) === todayString
  );

  // Overdue tasks (excluding completed tasks)
  const overdueTasks = tasks.filter(
    (task) =>
      getDate(task) &&
      getDate(task) < todayString &&
      task.status !== "Completed"
  );

  // Today's completed tasks
  const completedTasks = todayTasks.filter(
    (task) => task.status === "Completed"
  );

  const progress = todayTasks.length
    ? Math.round(
        (completedTasks.length / todayTasks.length) * 100
      )
    : 0;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    });

  const TaskCard = ({ task, overdue = false }) => (
    <div className="focus-task-card">
      <div className="focus-task-info">
        <h3>{task.title}</h3>
        <small>
          {overdue
            ? `Due: ${formatDate(task.dueDate)}`
            : "Due today"}
        </small>
      </div>

      <div className="focus-task-actions">
        <span
          className={`priority ${task.priority.toLowerCase()}`}
        >
          {task.priority}
        </span>

        <span
          className={`focus-status ${
            task.status.toLowerCase().replace(" ", "-")
          }`}
        >
          {task.status}
        </span>

        {task.status !== "Completed" && (
          <button
            className="focus-complete-btn"
            onClick={() => onComplete(task)}
          >
            Complete
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="daily-focus-page">
      <header className="topbar">
        <div>
          <h1>Daily Focus</h1>
          <p>Stay focused and make today productive.</p>
        </div>
      </header>

      <div className="focus-summary-grid">
        <div className="focus-summary-card">
          <h2>{todayTasks.length}</h2>
          <p>Today's Tasks</p>
        </div>

        <div className="focus-summary-card">
          <h2>{overdueTasks.length}</h2>
          <p>Overdue Tasks</p>
        </div>

        <div className="focus-summary-card">
          <h2>{completedTasks.length}</h2>
          <p>Completed Today</p>
        </div>
      </div>

      <section className="focus-progress-section">
        <div className="focus-section-heading">
          <h2>Today's Progress</h2>
          <strong>{progress}%</strong>
        </div>

        <div className="focus-progress-bar">
          <div style={{ width: `${progress}%` }} />
        </div>

        <p>
          {completedTasks.length} of {todayTasks.length} tasks
          completed
        </p>
      </section>

      <section className="focus-task-section">
        <h2>Today's Tasks</h2>

        {todayTasks.length === 0 ? (
          <p className="focus-empty">
            No tasks scheduled for today. Enjoy your free time!
          </p>
        ) : (
          todayTasks.map((task) => (
            <TaskCard key={task._id} task={task} />
          ))
        )}
      </section>

      <section className="focus-task-section">
        <h2>Overdue Tasks</h2>

        {overdueTasks.length === 0 ? (
          <p className="focus-empty">
            You're all caught up! No overdue tasks.
          </p>
        ) : (
          overdueTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              overdue
            />
          ))
        )}
      </section>
    </div>
  );
}

export default DailyFocus;
