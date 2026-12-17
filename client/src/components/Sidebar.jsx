
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">TaskFlow.</h2>

      <p className="menu-heading">MENU</p>

      <nav>
        <NavLink to="/" end className="nav-link">
          ▦ Dashboard
        </NavLink>

        <NavLink to="/my-tasks" className="nav-link">
          ☑ My Tasks
        </NavLink>

        <NavLink to="/calendar" className="nav-link">
          ◷ Calendar
        </NavLink>

        <NavLink to="/daily-focus" className="nav-link">
          ◎ Daily Focus
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <p>Stay focused.</p>
        <small>One task at a time.</small>
      </div>
    </aside>
  );
}

export default Sidebar;
