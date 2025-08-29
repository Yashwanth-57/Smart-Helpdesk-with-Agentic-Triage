// frontend/src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{ display: "flex", gap: 12, padding: 12, borderBottom: "1px solid #eee" }}>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/create-ticket">Create Ticket</Link>

      {(user?.role === "agent" || user?.role === "admin") && (
        <Link to="/agent">Agent</Link>
      )}
      {user?.role === "admin" && <Link to="/admin">Admin</Link>}

      <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
        <span style={{ fontSize: 12, opacity: 0.8 }}>
          {user?.name} ({user?.role})
        </span>
        <button onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;

