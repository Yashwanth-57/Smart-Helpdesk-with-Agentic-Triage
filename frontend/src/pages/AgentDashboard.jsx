// src/pages/AgentDashboard.jsx
import { useEffect, useState } from "react";
import { fetchOpenTickets, assignTicket, resolveTicket } from "../api/api";
import { useAuth } from "../contexts/AuthContext";
import { Link } from "react-router-dom";
import "../styles/agentDashboard.css";

const AgentDashboard = () => {
  const { user } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const loadTickets = async () => {
    try {
      setLoading(true);
      const data = await fetchOpenTickets();
      setTickets(data);
    } catch (err) {
      console.error("Failed to load open tickets:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const onAssign = async (id) => {
    try {
      setBusyId(id);
      const updatedTicket = await assignTicket(id);
      setTickets((prev) =>
        prev.map((t) => (t._id === updatedTicket._id ? updatedTicket : t))
      );
    } catch (e) {
      alert(e?.response?.data?.message || "Assign failed");
    } finally {
      setBusyId(null);
    }
  };

  const onResolve = async (id) => {
    try {
      setBusyId(id);
      const updatedTicket = await resolveTicket(id);
      setTickets((prev) =>
        prev.map((t) => (t._id === updatedTicket._id ? updatedTicket : t))
      );
    } catch (e) {
      alert(e?.response?.data?.message || "Resolve failed");
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <p>Loading open tickets...</p>;

  return (
    <div className="agent-dashboard">
      <h2>Agent Queue</h2>
      {tickets.length === 0 && <p className="no-tickets">🎉 No open tickets right now.</p>}

      <ul>
        {tickets.map((t) => {
          const isMine = t.assignedTo && user && String(t.assignedTo) === String(user._id);

          return (
            <li key={t._id}>
              <div className="ticket-row">
                <div className="ticket-info">
                  <strong>{t.title}</strong>
                  <div className="ticket-meta">
                    status: {t.status} • category: {t.category || "—"}
                  </div>
                </div>

                <div className="ticket-actions">
                  <Link to={`/ticket/${t._id}`}>View</Link>

                  {!t.assignedTo && (
                    <button disabled={busyId === t._id} onClick={() => onAssign(t._id)}>
                      {busyId === t._id ? "Assigning..." : "Take Ticket"}
                    </button>
                  )}

                  {(isMine || (user && user.role === "admin")) && (
                    <button disabled={busyId === t._id} onClick={() => onResolve(t._id)}>
                      {busyId === t._id ? "Resolving..." : "Resolve"}
                    </button>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default AgentDashboard;


