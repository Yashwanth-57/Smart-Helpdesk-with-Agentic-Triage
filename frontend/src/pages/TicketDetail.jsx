// src/pages/TicketDetail.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchTicketById, markInProgress, resolveTicket } from "../api/api";
import { useAuth } from "../contexts/AuthContext";
import "../styles/ticketDetail.css";

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const loadTicket = async () => {
    try {
      setLoading(true);
      const data = await fetchTicketById(id);
      setTicket(data);
    } catch (error) {
      console.error("Failed to fetch ticket:", error);
      alert("Failed to load ticket");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTicket();
  }, [id]);

  const handleStatusChange = async (status) => {
    try {
      setUpdating(true);
      if (status === "in_progress") {
        await markInProgress(ticket._id);
      } else if (status === "resolved") {
        await resolveTicket(ticket._id);
      }
      loadTicket();
    } catch (err) {
      alert(err?.response?.data?.message || "Update failed");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <p>Loading ticket...</p>;
  if (!ticket) return <p>Ticket not found</p>;

  return (
    <div className="ticket-detail">
      <h2>{ticket.title}</h2>

     <p>
  <strong>Status:</strong>{" "}
  <span className={`status-${ticket.status}`}>{ticket.status}</span>
</p>

      <p><strong>Description:</strong> {ticket.description}</p>
      <p><strong>Category:</strong> {ticket.category || "—"}</p>
      <p><strong>Created by:</strong> {ticket.createdBy?.name || "Unknown"}</p>

      {user && (user.role === "agent" || user.role === "admin") && (
        <div className="update-actions">
          <button
            disabled={updating}
            onClick={() => handleStatusChange("in_progress")}
          >
            {updating ? "Updating..." : "Mark In Progress"}
          </button>
          <button
            disabled={updating}
            onClick={() => handleStatusChange("resolved")}
          >
            {updating ? "Updating..." : "Mark Resolved"}
          </button>
        </div>
      )}

      <div className="back-btn">
        <button onClick={() => navigate(-1)}>Back</button>
      </div>
    </div>
  );
};

export default TicketDetail;




