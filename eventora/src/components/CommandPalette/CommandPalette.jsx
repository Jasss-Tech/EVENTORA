import "./CommandPalette.css";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const CommandPalette = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const [query, setQuery] = useState("");

  if (!isOpen) return null;

  const commands = [
    { label: "Go to Events", action: () => navigate("/dashboard/events") },
    { label: "Add Event", action: () => navigate("/dashboard/add-event") },
    { label: "Analytics", action: () => navigate("/dashboard/analytics") },
    user?.role === "SUPER_ADMIN" && {
      label: "Settings",
      action: () => navigate("/dashboard/settings"),
    },
    {
      label: "Logout",
      action: () => {
        logout();
        navigate("/login");
      },
    },
  ].filter(Boolean);

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="palette-backdrop" onClick={onClose}>
      <div className="palette" onClick={(e) => e.stopPropagation()}>
        <input
          autoFocus
          placeholder="Type a command…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <ul>
          {filtered.map((cmd, i) => (
            <li
              key={i}
              onClick={() => {
                cmd.action();
                onClose();
              }}
            >
              {cmd.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CommandPalette;
