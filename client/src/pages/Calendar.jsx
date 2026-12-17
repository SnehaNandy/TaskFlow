
import { useState } from "react";

function Calendar({ tasks }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const today = new Date();

  const getTasksForDate = (day) => {
    return tasks.filter((task) => {
      if (!task.dueDate) return false;

      const dueDate = new Date(task.dueDate);

      return (
        dueDate.getUTCDate() === day &&
        dueDate.getUTCMonth() === month &&
        dueDate.getUTCFullYear() === year
      );
    });
  };

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDate(null);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDate(null);
  };

  const monthName = currentDate.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric"
  });

  const selectedTasks = selectedDate
    ? getTasksForDate(selectedDate)
    : [];

  return (
    <div className="calendar-page">
      <header className="topbar">
        <div>
          <h1>Calendar</h1>
          <p>View and manage your tasks by date.</p>
        </div>
      </header>

      <section className="calendar-section">
        <div className="calendar-header">
          <button onClick={previousMonth}>←</button>

          <h2>{monthName}</h2>

          <button onClick={nextMonth}>→</button>
        </div>

        <div className="calendar-grid">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
            (day) => (
              <div key={day} className="calendar-weekday">
                {day}
              </div>
            )
          )}

          {Array.from({ length: firstDay }).map((_, index) => (
            <div key={`empty-${index}`} className="calendar-day empty" />
          ))}

          {Array.from({ length: daysInMonth }, (_, index) => {
            const day = index + 1;
            const dayTasks = getTasksForDate(day);

            const isToday =
              day === today.getDate() &&
              month === today.getMonth() &&
              year === today.getFullYear();

            return (
              <button
                key={day}
                className={`calendar-day ${
                  isToday ? "today" : ""
                } ${
                  selectedDate === day ? "selected" : ""
                }`}
                onClick={() => setSelectedDate(day)}
              >
                <span>{day}</span>

                {dayTasks.length > 0 && (
                  <span className="calendar-task-count">
                    {dayTasks.length} task(s)
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {selectedDate && (
        <section className="selected-date-section">
          <h2>
            Tasks on {selectedDate} {monthName}
          </h2>

          {selectedTasks.length === 0 ? (
            <p>No tasks scheduled for this date.</p>
          ) : (
            selectedTasks.map((task) => (
              <div key={task._id} className="calendar-task">
                <h3>{task.title}</h3>
                <span>{task.priority}</span>
                <span>{task.status}</span>
              </div>
            ))
          )}
        </section>
      )}
    </div>
  );
}

export default Calendar;
