import "../Pages_Stylesheet/EditEvent.css";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import PageTransition from "../components/PageTransition";

const EditEvent = () => {
  const { id } = useParams();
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

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await api.get(`/${id}`);
        const e = res.data;

        setForm({
          name: e.name,
          date: e.date.split("T")[0],
          time: e.time || "",
          location: e.location,
          revenue: e.revenue,
          expense: e.expense,
          image: e.image || "",
        });
      } catch {
        setError("Failed to load event");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await api.put(`/${id}`, {
        ...form,
        revenue: Number(form.revenue),
        expense: Number(form.expense),
      });

      alert("✅ Event updated successfully");
      navigate("/dashboard/events");
    } catch {
      setError("Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="page-status">Loading event...</p>;

  return (
    <PageTransition>
      <div className="edit-event-page edit-bg">
        <div className="edit-card">
          <h2 className="edit-title">✏️ Edit Event</h2>

          <form onSubmit={handleSubmit} className="edit-form">
            <div className="form-grid">
              <div>
                <label>Event Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Time</label>
                <input
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Location</label>
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Revenue (₹)</label>
                <input
                  type="number"
                  name="revenue"
                  value={form.revenue}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Expense (₹)</label>
                <input
                  type="number"
                  name="expense"
                  value={form.expense}
                  onChange={handleChange}
                />
              </div>

              <div className="full">
                <label>Image URL</label>
                <input
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                />
              </div>
            </div>

            {error && <p className="error-text">{error}</p>}

            <div className="actions">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => navigate("/dashboard/events")}
              >
                Cancel
              </button>

              <button className="btn-save" type="submit" disabled={saving}>
                {saving ? "Saving..." : "Update Event"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </PageTransition>
  );
};

export default EditEvent;
