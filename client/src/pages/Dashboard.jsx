
import StatCard from "../components/StatCard";
import TaskList from "../components/TaskList";

function Dashboard({
  tasks,
  loading,
  apiError,
  onDelete,
  onEdit,
  openModal
}) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(
    (t) => t.status === "Completed"
  ).length;
  const inProgressTasks = tasks.filter(
    (t) => t.status === "In Progress"
  ).length;
  const pendingTasks = tasks.filter(
    (t) => t.status === "Pending"
  ).length;

  return (
    <>
      <header className="topbar">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your productivity overview.</p>
        </div>

        <button className="add-task-btn" onClick={openModal}>
          + Add Task
        </button>
      </header>

      <section className="stats-grid">
        <StatCard
          title="Total Tasks"
          value={totalTasks}
          description="All your tasks"
        />

        <StatCard
          title="Completed"
          value={completedTasks}
          description="Tasks finished"
        />

        <StatCard
          title="In Progress"
          value={inProgressTasks}
          description="Currently working"
        />

        <StatCard
          title="Pending"
          value={pendingTasks}
          description="Waiting to start"
        />
      </section>

      <section className="tasks-section">
        <div className="section-heading">
          <div>
            <h2>My Tasks</h2>
            <p>Keep track of your work.</p>
          </div>
        </div>

        {apiError && <p className="error">{apiError}</p>}

        {loading ? (
          <p>Loading tasks...</p>
        ) : (
          <TaskList tasks={tasks} onDelete={onDelete} onEdit={onEdit}/>
        )}
      </section>
    </>
  );
}

export default Dashboard;
