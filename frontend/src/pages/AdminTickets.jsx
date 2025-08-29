// src/pages/AdminTickets.jsx
import { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { fetchTickets, assignTicket, resolveTicket, fetchAgents } from "../api/api";
import "../styles/adminTickets.css";

const AdminTickets = () => {
  const { user } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [agents, setAgents] = useState([]);
  const [selectedAgent, setSelectedAgent] = useState({});
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") return <Navigate to="/dashboard" replace />;

  const load = async () => {
    try {
      setLoading(true);
      const [ticketData, agentData] = await Promise.all([
        fetchTickets(),
        fetchAgents()
      ]);
      setTickets(ticketData);
      setAgents(agentData);
    } catch (e) {
      console.error("Failed to load tickets or agents:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onAssign = async (ticketId, agentId) => {
    if (!agentId) {
      alert("Please select an agent first.");
      return;
    }
    try {
      setBusyId(ticketId);
      await assignTicket(ticketId, agentId);
      await load();
    } catch (err) {
      console.error("Assign failed:", err);
      alert(err?.response?.data?.message || "Assign failed");
    } finally {
      setBusyId(null);
    }
  };

  const onResolve = async (id) => {
    try {
      setBusyId(id);
      await resolveTicket(id);
      await load();
    } catch (e) {
      console.error("Resolve failed:", e);
      alert(e?.response?.data?.message || "Resolve failed");
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <p>Loading tickets...</p>;

  return (
    <div className="admin-tickets">
      <h2>All Tickets</h2>
      {tickets.length === 0 && <p>No tickets found.</p>}

      <ul>
        {tickets.map((t) => (
          <li key={t._id}>
            <div className="ticket-row">
              <div className="ticket-info">
                <strong>{t.title}</strong>
                <div className="ticket-meta">
                  status: {t.status} • user: {t.createdBy?.name || "unknown"} • assignedTo: {t.assignedTo?.name || "none"}
                </div>
              </div>
              <div className="ticket-actions">
                <Link to={`/ticket/${t._id}`}>View</Link>

                <select 
                  value={selectedAgent[t._id] || ""} 
                  onChange={e => setSelectedAgent({...selectedAgent, [t._id]: e.target.value})}
                >
                  <option value="">--Select agent--</option>
                  {agents.map(agent => (
                    <option key={agent._id} value={agent._id}>{agent.name}</option>
                  ))}
                </select>

                <button 
                  disabled={busyId === t._id} 
                  onClick={() => onAssign(t._id, selectedAgent[t._id])}
                >
                  {busyId === t._id ? "Assigning..." : "Reassign"}
                </button>

                <button 
                  disabled={busyId === t._id} 
                  onClick={() => onResolve(t._id)}
                >
                  {busyId === t._id ? "Resolving..." : "Resolve"}
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminTickets;



