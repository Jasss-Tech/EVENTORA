import { useState, useEffect } from "react";
import api from "../services/api";
import PageTransition from "../components/PageTransition";
import "../Pages_Stylesheet/Societies.css";

export default function Societies() {
  const [societies, setSocieties] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    const fetchSocieties = async () => {
      try {
        const res = await api.get("/societies");
        setSocieties(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSocieties();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/societies", { name });
      setSocieties([...societies, res.data]);
      setName("");
    } catch (err) {
      console.error(err);
      alert("Error adding society");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.delete(`/societies/${id}`);
      setSocieties(societies.filter((s) => s.id !== id));
    } catch (err) {
      console.error(err);
      alert("Error deleting society");
    }
  };

  return (
    <PageTransition>
      <div className="societies-page">
        <div className="societies-header">
          <h1>🏛️ Manage Societies</h1>
          <p>Create and manage IEEE / technical societies</p>
        </div>

        {/* ADD SOCIETY */}
        <form onSubmit={handleAdd} className="society-form">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Society Name"
            required
          />
          <button type="submit">➕ Add</button>
        </form>

        {/* SOCIETY LIST */}
        <div className="societies-list">
          {societies.length === 0 ? (
            <p className="empty">No societies created yet</p>
          ) : (
            societies.map((s) => (
              <div key={s.id} className="society-card">
                <span>{s.name}</span>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(s.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </PageTransition>
  );
}
