import { useNavigate } from "react-router-dom";
import events from "../../data/Event_Data.json";

const EventPreview = () => {
  const navigate = useNavigate();
  const previewEvents = events.slice(0, 3);

  return (
    <section className="event-preview">
      <h2>Upcoming Events</h2>

      <div className="preview-grid">
        {previewEvents.map((event) => (
          <div
            className="preview-card"
            key={event.id}
            onClick={() => navigate("/events")}
            style={{ cursor: "pointer" }}
          >
            <p>{event.date}</p>
            <p>{event.location}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EventPreview;
