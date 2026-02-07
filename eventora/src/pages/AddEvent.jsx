import "../Pages_Stylesheet/AddEvent.css";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AddEvent = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    location: "",
    revenue: "",
    expense: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const profit =
    form.revenue && form.expense
      ? Number(form.revenue) - Number(form.expense)
      : null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await api.post("/", {
        ...form,
        revenue: Number(form.revenue),
        expense: Number(form.expense),
      });

      alert("🎉 Event added successfully!");
      navigate("/dashboard/events");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add event");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-event-page">
      <div className="add-card">
        <h2 className="add-title">➕ Add New Event</h2>
        <p className="add-subtitle">
          Create and track event revenue, expenses & profit
        </p>

        <form onSubmit={handleSubmit} className="add-form">
          <div className="form-grid">
            <div>
              <label>Event Name</label>
              <input
                name="name"
                placeholder="AI Workshop"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Date</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Time</label>
              <input
                name="time"
                placeholder="10:00 AM"
                value={form.time}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>Location</label>
              <input
                name="location"
                placeholder="Bangalore"
                value={form.location}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Revenue (₹)</label>
              <input
                type="number"
                name="revenue"
                placeholder="60000"
                value={form.revenue}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>Expense (₹)</label>
              <input
                type="number"
                name="expense"
                placeholder="30000"
                value={form.expense}
                onChange={handleChange}
                required
              />
            </div>

            <div className="full">
              <label>Image URL (optional)</label>
              <input
                name="image"
                placeholder="https://image-url.com/banner.png"
                value={form.image}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* PROFIT PREVIEW */}
          {profit !== null && (
            <div className={`profit-preview ${profit >= 0 ? "profit" : "loss"}`}>
              📊 Estimated Profit: ₹{profit}
            </div>
          )}

          {error && <p className="error-text">{error}</p>}

          <div className="actions">
            <button
              type="button"
              className="btn-cancel"
              onClick={() => navigate("/dashboard/events")}
            >
              Cancel
            </button>

            <button className="btn-submit" type="submit" disabled={loading}>
              {loading ? "Adding..." : "Add Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEvent;
