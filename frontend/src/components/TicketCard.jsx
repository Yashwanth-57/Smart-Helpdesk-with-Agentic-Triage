// src/components/TicketCard.jsx
import { Link } from "react-router-dom";

const TicketCard = ({ ticket, onResolve }) => {
  return (
    <div className="ticket-card" style={{ border: "1px solid #ccc", padding: "1rem", marginBottom: "1rem" }}>
      <h3>{ticket.subject}</h3>
      <p>Status: {ticket.status}</p>
      <Link to={`/ticket/${ticket._id}`}>View Details</Link>
      {onResolve && ticket.status !== "resolved" && (
        <button 
          style={{ marginLeft: "1rem", backgroundColor: "green", color: "white" }} 
          onClick={onResolve}
        >
          Mark as Resolved
        </button>
      )}
    </div>
  );
};

export default TicketCard;


