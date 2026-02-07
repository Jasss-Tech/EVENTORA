import PageTransition from "../components/PageTransition";
import "../Pages_Stylesheet/About.css";

const About = () => {
  return (
    <PageTransition>
      <div className="about-page">
        <div className="about-hero">
          <h1>About Eventora</h1>
          <p>
            Smart event management for modern technical societies
          </p>
        </div>

        <div className="about-card">
          <p>
            <strong>Eventora</strong> is an event management platform designed to
            help organizations plan, manage, and analyze events efficiently.
          </p>

          <p>
            Built especially for technical societies like <strong>IEEE</strong>,
            Eventora simplifies event creation, financial tracking, and reporting
            — all in one unified dashboard.
          </p>

          <ul className="about-features">
            <li>📅 Create and manage events effortlessly</li>
            <li>💰 Track revenue, expenses & profit</li>
            <li>🏛️ Organize society activities centrally</li>
            <li>📊 Generate insights and analytics</li>
          </ul>
        </div>
      </div>
    </PageTransition>
  );
};

export default About;
