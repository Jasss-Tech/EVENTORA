import React, { useContext, useState } from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";

import CommandPalette from "./components/CommandPalette/CommandPalette";
import useCommandPalette from "./hooks/useCommandPalette";

import Sidebar from "./components/Sidebar/Sidebar";
import Header from "./components/Header/Header";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import { AuthContext } from "./context/AuthContext";

import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Events from "./pages/Events";
import AddEvent from "./pages/AddEvent";
import EditEvent from "./pages/EditEvent";
import Settings from "./pages/Settings";
import Analytics from "./pages/Analytics";

import "./App.css";

/* ---------- DASHBOARD LAYOUT (ROLLBACK) ---------- */
const DashboardLayout = () => (
  <div className="layout">
    <Sidebar />
    <div className="main">
      <Header />
      <Outlet />
    </div>
  </div>
);



function App() {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  const [paletteOpen, setPaletteOpen] = useState(false);
  useCommandPalette(() => setPaletteOpen(true));

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={<Navigate to={user ? "/dashboard" : "/login"} />}
          />

          <Route
            path="/login"
            element={user ? <Navigate to="/dashboard" /> : <Login />}
          />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Navigate to="analytics" />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="events" element={<Events />} />
              <Route path="add-event" element={<AddEvent />} />
              <Route path="edit-event/:id" element={<EditEvent />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AnimatePresence>

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
    </>
  );
}


export default App;
