import HeroSection from "../components/Homepage/HeroSection";
import EventPreview from "../components/Homepage/EventPreview";
import PageTransition from "../components/PageTransition";
import "../Pages_Stylesheet/Home.css";

const Home = () => {
  return (
    <PageTransition>
      <div className="home-page">
        <HeroSection />
        <EventPreview />
      </div>
    </PageTransition>
  );
};

export default Home;
