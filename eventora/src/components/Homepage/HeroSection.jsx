import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="home-hero">
      <h1>Eventora</h1>
      <p>Manage, discover, and organize events effortlessly</p>

      <div className="home-actions">
        <button
          className="primary-btn"
          onClick={() => navigate("/events")}
        >
          Explore Events
        </button>

        <button
          className="secondary-btn"
          onClick={() => navigate("/add-event")}
        >
          Create Event
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
