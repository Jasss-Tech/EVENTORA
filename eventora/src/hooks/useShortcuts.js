import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function useShortcuts(logout) {
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e) => {
      if (!e.ctrlKey) return;

      switch (e.key.toLowerCase()) {
        case "e":
          navigate("/dashboard/events");
          break;
        case "a":
          navigate("/dashboard/analytics");
          break;
        case "n":
          navigate("/dashboard/add-event");
          break;
        case "l":
          logout();
          navigate("/login");
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [navigate, logout]);
}
