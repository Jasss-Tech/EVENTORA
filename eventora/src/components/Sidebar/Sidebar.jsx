import "./Sidebar.css";
import { NavLink, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  PlusCircle,
  Settings,
  BarChart3,
  LogOut,
  ShieldAlert,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

import githubIcon from "../../assets/githubIcon.png";

function Sidebar() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const isSuperAdmin = user?.role === "SUPER_ADMIN";

  /* ---------- COLLAPSE ---------- */
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`glass-sidebar ${collapsed ? "collapsed" : ""}`}>
      {/* ---------- HEADER ---------- */}
      <div className="sidebar-header">
        {!collapsed && <h1 className="eventora">Eventora</h1>}
        <button
          className="collapse-btn"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>

      {/* ---------- ROLE BADGE ---------- */}
      {!collapsed && user && (
        <div className={`role-pill ${isSuperAdmin ? "super" : "admin"}`}>
          {user.role.replace("_", " ")}
        </div>
      )}

      {/* ---------- NAV ---------- */}
      <nav className="menu">
        <NavLink to="/dashboard/events" className="nav-item">
          <CalendarDays size={20} />
          {!collapsed && <span>Events</span>}
        </NavLink>

        <NavLink to="/dashboard/add-event" className="nav-item">
          <PlusCircle size={20} />
          {!collapsed && <span>Add Event</span>}
        </NavLink>

        <NavLink to="/dashboard/analytics" className="nav-item">
          <BarChart3 size={20} />
          {!collapsed && <span>Analytics</span>}
        </NavLink>

        {/* SETTINGS (SUPER ADMIN ONLY) */}
        <NavLink
          to={isSuperAdmin ? "/dashboard/settings" : "#"}
          className={`nav-item ${!isSuperAdmin ? "disabled" : ""}`}
          onClick={(e) => !isSuperAdmin && e.preventDefault()}
          title={!isSuperAdmin ? "Only SUPER ADMIN can access" : ""}
        >
          {isSuperAdmin ? <Settings size={20} /> : <ShieldAlert size={20} />}
          {!collapsed && <span>Settings</span>}
        </NavLink>
      </nav>

      {/* ---------- FOOTER ---------- */}
      <div className="sidebar-footer">
        {/* LOGOUT */}
        <button
          className="logout-btn"
          onClick={() => {
            logout();
            navigate("/login");
          }}
        >
          <LogOut size={18} />
          {!collapsed && <span>Logout</span>}
        </button>

        {!collapsed && (
          <p className="footer-text">
            © 2025 Eventora<br />
            <a
              href="https://github.com/MeshachDev"
              target="_blank"
              rel="noopener noreferrer"
            >
              Meshach <img height="14" src={githubIcon} alt="GitHub" />
            </a>
          </p>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
