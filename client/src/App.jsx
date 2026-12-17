
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import MyTasks from "./pages/MyTasks";
import Calendar from "./pages/Calendar";
import DailyFocus from "./pages/DailyFocus";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "./services/taskService";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [editingTask, setEditingTask] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    priority: "Medium",
    status: "Pending",
    dueDate: ""
  });

  const [titleError, setTitleError] = useState("");

  // Fetch tasks from MongoDB
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (error) {
        setApiError("Failed to load tasks. Please try again.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // Open Add Task modal
  const openModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
    setTitleError("");

    setFormData({
      title: "",
      priority: "Medium",
      status: "Pending",
      dueDate: ""
    });
  };

  const openEditModal = (task) => {
    setEditingTask(task);

    setFormData({
      title: task.title,
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : ""
    });

    setTitleError("");
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };
  // Handle form inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    if (name === "title") {
      setTitleError("");
    }
  };

  // Add new task
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setTitleError("Title is required");
      return;
    }

    try {
      const taskData = {
        ...formData,
        title: formData.title.trim(),
        dueDate: formData.dueDate || null
      };

      if (editingTask) {
        // Update existing task
        const response = await updateTask(
          editingTask._id,
          taskData
        );
        console.log("Updated task:", response.task);

        setTasks((prev) =>
          prev.map((task) =>
            task._id === editingTask._id
              ? response.task
              : task
          )
        );
      } else {
        // Create new task
        const response = await createTask(taskData);

        setTasks((prev) => [...prev, response.task]);
      }

      setApiError("");
      closeModal();

    } catch (error) {
      setApiError(
        error.response?.data?.message ||
        "Failed to save task."
      );

      console.error(error);
    }
  };
  const handleComplete = async (task) => {
    try {
      const updatedData = {
        ...task,
        status: "Completed"
      };

      const response = await updateTask(task._id, updatedData);

      setTasks((prev) =>
        prev.map((item) =>
          item._id === task._id ? response.task : item
        )
      );

      setApiError("");
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
        "Failed to complete task."
      );

      console.error(error);
    }
  };
  // Delete task
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);

      setTasks((prev) =>
        prev.filter((task) => task._id !== id)
      );

      setApiError("");
    } catch (error) {
      setApiError("Failed to delete task.");
      console.error(error);
    }
  };

  return (
    <div className="dashboard">
      <Sidebar />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                tasks={tasks}
                loading={loading}
                apiError={apiError}
                onDelete={handleDelete}
                openModal={openModal}
                onEdit={openEditModal}
              />
            }
          />

          <Route
            path="/my-tasks"
            element={
              <MyTasks
                tasks={tasks}
                loading={loading}
                apiError={apiError}
                onDelete={handleDelete}
                onEdit={openEditModal}
              />
            }
          />
          <Route
            path="/calendar"
            element={<Calendar tasks={tasks} />}
          />

          <Route
            path="/daily-focus"
            element={
              <DailyFocus
                tasks={tasks}
                onComplete={handleComplete}
              />
            }
          />
        </Routes>

        {/* Add Task Modal */}
        {isModalOpen && (
          <div className="modal-overlay" onClick={closeModal}>
            <div
              className="modal"
              onClick={(e) => e.stopPropagation()}
            >
              <h2>{editingTask ? "Edit Task" : "Add New Task"}</h2>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="title">
                    Task Title <span className="required">*</span>
                  </label>

                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter task title"
                    required
                  />

                  {titleError && (
                    <span className="error">{titleError}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="priority">Priority</label>

                  <select
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="status">Status</label>

                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="dueDate">Due Date</label>

                  <input
                    type="date"
                    id="dueDate"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="btn-cancel"
                    onClick={closeModal}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="btn-submit">
                    {editingTask ? "Save Changes" : "Add Task"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
