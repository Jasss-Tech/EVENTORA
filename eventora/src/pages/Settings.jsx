import "../Pages_Stylesheet/Settings.css";
import PageTransition from "../components/PageTransition";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

function Settings() {
  const { user, logout } = useContext(AuthContext);

  const [darkMode, setDarkMode] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);

  return (
    <PageTransition>
      <div className="settings-page">
        <h1 className="settings-title">⚙️ Settings</h1>

        {/* PROFILE */}
        <div className="settings-card">
          <h3>👤 Profile</h3>
          <p><strong>Name:</strong> {user?.name || "User"}</p>
          <p><strong>Email:</strong> {user?.email || "—"}</p>
          <p><strong>Role:</strong> {user?.role || "Member"}</p>
        </div>

        {/* APPEARANCE */}
        <div className="settings-card">
          <h3>🎨 Appearance</h3>
          <label className="toggle">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            <span>Enable Dark Mode</span>
          </label>
          <p className="hint">Theme switching ready (logic can be wired later)</p>
        </div>

        {/* NOTIFICATIONS */}
        <div className="settings-card">
          <h3>🔔 Notifications</h3>
          <label className="toggle">
            <input
              type="checkbox"
              checked={emailNotif}
              onChange={() => setEmailNotif(!emailNotif)}
            />
            <span>Email notifications for events</span>
          </label>
        </div>

        {/* SECURITY */}
        <div className="settings-card">
          <h3>🔐 Security</h3>
          <button className="settings-btn">Change Password</button>
          <button className="settings-btn danger" onClick={logout}>
            Logout
          </button>
        </div>

        {/* DATA */}
        <div className="settings-card">
          <h3>🗂️ Data & Privacy</h3>
          <button className="settings-btn">Export My Data</button>
          <button className="settings-btn danger">Clear Local Cache</button>
        </div>

        {/* ABOUT */}
        <div className="settings-card small">
          <p>Eventora v1.0.0</p>
          <p>© 2025 IEEE MTT-S</p>
        </div>
      </div>
    </PageTransition>
  );
}

export default Settings;
