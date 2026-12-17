
import { useState } from "react";
import TaskList from "../components/TaskList";

function MyTasks({ tasks, loading, apiError, onDelete, onEdit }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="tasks-page">
      <header className="topbar">
        <div>
          <h1>My Tasks</h1>
          <p>Manage and organize all your tasks.</p>
        </div>
      </header>

      <section className="tasks-section">
        <div className="task-filters">
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        {apiError && <p className="error">{apiError}</p>}

        {loading ? (
          <p>Loading tasks...</p>
        ) : (
          <>
            <p className="task-count">
                {filteredTasks.length} tasks found
            </p>
            <TaskList
              tasks={filteredTasks}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          </>
        )}
      </section>
    </div>
  );
}

export default MyTasks;
