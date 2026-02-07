import "../Pages_Stylesheet/Events.css";
import React, { useState, useEffect, useContext } from "react";
import api from "../services/api";

import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { user } = useContext(AuthContext); // 🔑 logged-in user

  // Fetch events
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await api.get("/"); // GET /api/events
        setEvents(res.data);
      } catch (err) {
        console.error("Error fetching events:", err.response?.data || err.message);
        setError("Failed to load events.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Delete event
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      await api.delete(`/${id}`); // DELETE /api/events/:id
      setEvents((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      console.error("Error deleting event:", err.response?.data || err.message);
      alert(
        err.response?.data?.message ||
          "You are not allowed to delete this event."
      );
    }
  };

  if (loading) return <p className="status-text">Loading events...</p>;
  if (error) return <p className="status-text error">{error}</p>;

  return (
    <div className="event-container">
      <h1 className="title">All Events</h1>

      {events.length === 0 ? (
        <div className="no-events">
          <p style={{ padding: "1.5rem" }}>Add Events to get started!</p>
        </div>
      ) : (
        <div className="events">
          {events.map((event) => {
            const day = new Date(event.date).toLocaleDateString("en-US", {
              weekday: "long",
            });

            const canModify =
               user &&
                (user.id === event.createdById || user.role === "SUPER_ADMIN");


            return (
              <div key={event.id} className="event-card">
                {event.image && (
                  <img src={event.image} alt={event.name} width="150" />
                )}

                <h3 className="event-name">{event.name}</h3>
                <p>
                  📅 {new Date(event.date).toLocaleDateString()} ({day})
                </p>
                <p>🕓 {event.time || "—"}</p>
                <p>📍 {event.location}</p>

                <p>💰 Revenue: ₹{event.revenue}</p>
                <p>💸 Expense: ₹{event.expense}</p>
                <p style={{ color: "green", fontWeight: "bold" }}>
                  📈 Profit: ₹{event.profit}
                </p>

                {/* 🔒 ONLY CREATOR CAN EDIT / DELETE */}
                {canModify && (
                  <div style={{ marginTop: "0.5rem" }}>
                    <Link
                      to={`/dashboard/edit-event/${event.id}`}
                      className="edit_btn"
                      style={{
                        marginRight: "0.5rem",
                        background: "#4F46E5",
                        color: "#fff",
                        padding: "0.3rem 0.6rem",
                        borderRadius: "5px",
                        textDecoration: "none",
                      }}
                    >
                      Edit
                    </Link>

                    <button
                      className="del_btn"
                      onClick={() => handleDelete(event.id)}
                      style={{
                        background: "#dc2626",
                        color: "#fff",
                        border: "none",
                        padding: "0.3rem 0.6rem",
                        borderRadius: "5px",
                      }}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Events;
