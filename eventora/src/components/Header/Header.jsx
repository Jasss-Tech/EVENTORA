import "./Header.css";
import logo_IEEE from "../../assets/IEEE_LOGO.png";
import logo_mtts from "../../assets/MTTS_LOGO.png";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

function Header() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    localStorage.removeItem("lastLogin");
    navigate("/login");
  };

  const lastLogin =
    localStorage.getItem("lastLogin") ||
    new Date().toLocaleString();

  return (
    <div className="header">
      {/* ---------- LEFT ---------- */}
      <div className="header-left">
        <img
          src={logo_IEEE}
          alt="IEEE"
          className="logo"
          onClick={() => (window.location.href = "https://ieee.org")}
        />
        <img
          src={logo_mtts}
          alt="MTT-S"
          className="logo"
          onClick={() => (window.location.href = "https://mtt.org/")}
        />
      </div>

      {/* ---------- NAV ---------- */}
      <ul className="header-ul">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      {/* ---------- PROFILE ---------- */}
      {user && (
        <div className="profile-wrapper">
          {/* Role Badge */}
          <span
            className={`role-badge ${
              user.role === "SUPER_ADMIN" ? "super" : "admin"
            }`}
          >
            {user.role.replace("_", " ")}
          </span>

          {/* Avatar */}
          <div
            className="avatar"
            onClick={() => setOpen(!open)}
          >
            {user.name?.[0] || "U"}
          </div>

          {/* Dropdown */}
          {open && (
            <div className="profile-dropdown">
              <p className="dropdown-name">{user.name}</p>
              <p className="dropdown-role">{user.role}</p>
              <p className="dropdown-time">
                Last login:<br />{lastLogin}
              </p>
              <button onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Header;
