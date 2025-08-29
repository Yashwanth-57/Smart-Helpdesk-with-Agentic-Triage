// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchTickets, fetchOpenTickets } from "../api/api";
import { useAuth } from "../contexts/AuthContext";
import TicketCard from "../components/TicketCard";
import CreateTicket from "./CreateTicket";
import "../styles/dashboard.css";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Redirect admins and agents away from user dashboard
  useEffect(() => {
    if (user?.role === "admin") {
      navigate("/admin");
    } else if (user?.role === "agent") {
      navigate("/agent");
    }
  }, [user, navigate]);

  const getTickets = async () => {
    try {
      let data = [];
      if (user.role === "agent") {
        data = await fetchOpenTickets(); // agent sees assigned tickets
      } else {
        data = await fetchTickets(); // normal user sees own tickets
      }
      setTickets(data);
    } catch (err) {
      console.error("Error fetching tickets:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) getTickets();
  }, [user]);

  if (loading) return <p>Loading tickets...</p>;

  return (
    <div className="dashboard">
      

      {user.role === "user" && (
        <CreateTicket
          onTicketCreated={(newTicket) => setTickets([newTicket, ...tickets])}
        />
      )}
      <h2>{user.role === "agent" ? "Assigned Tickets" : "My Tickets"}</h2>

      {tickets.length === 0 && <p>No tickets available.</p>}
      {tickets.map((ticket) => (
        <TicketCard key={ticket._id} ticket={ticket} />
      ))}
    </div>
  );
};

export default Dashboard;








