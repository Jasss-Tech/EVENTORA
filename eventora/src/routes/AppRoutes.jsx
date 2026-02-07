import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Events from "../pages/Events";
import AddEvent from "../pages/AddEvent";
import Login from "../pages/Login";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />

      {/* Dashboard */}
      <Route path="/dashboard/events" element={<Events />} />
      <Route path="/dashboard/add-event" element={<AddEvent />} />
    </Routes>
  );
};

export default AppRoutes;
