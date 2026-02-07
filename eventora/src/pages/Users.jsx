import { useState, useEffect } from "react";
import api from "../services/api";
import PageTransition from "../components/PageTransition";
import "../Pages_Stylesheet/Users.css";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "MANAGER",
    password: "",
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/users");
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUsers();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post("/users", form);
      setUsers([...users, form]); // backend-safe improvement later
      setForm({ name: "", email: "", role: "MANAGER", password: "" });
    } catch {
      alert("Error adding user");
    }
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
      password: "",
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/users/${editingId}`, form);
      setUsers(
        users.map((u) =>
          u.id === editingId ? { ...u, ...form } : u
        )
      );
      setEditingId(null);
      setForm({ name: "", email: "", role: "MANAGER", password: "" });
    } catch {
      alert("Error updating user");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.delete(`/users/${id}`);
      setUsers(users.filter((u) => u.id !== id));
    } catch {
      alert("Error deleting user");
    }
  };

  return (
    <PageTransition>
      <div className="users-page">
        <h1>👥 Manage Users</h1>

        {/* FORM */}
        <form
          className="user-form"
          onSubmit={editingId ? handleUpdate : handleAdd}
        >
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            required
          />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="MANAGER">Manager</option>
            <option value="SUPER_ADMIN">Super Admin</option>
          </select>
          <input
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            required
          />

          <button type="submit">
            {editingId ? "Update User" : "Add User"}
          </button>
        </form>

        {/* USERS LIST */}
        <div className="users-list">
          {users.length === 0 ? (
            <p className="empty">No users found</p>
          ) : (
            users.map((u) => (
              <div key={u.id} className="user-card">
                <div>
                  <strong>{u.name}</strong>
                  <p>{u.email}</p>
                  <span className="role">{u.role}</span>
                </div>

                <div className="actions">
                  <button onClick={() => handleEdit(u)}>Edit</button>
                  <button
                    className="danger"
                    onClick={() => handleDelete(u.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </PageTransition>
  );
}
