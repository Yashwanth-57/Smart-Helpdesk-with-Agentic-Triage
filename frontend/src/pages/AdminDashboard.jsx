// src/pages/AdminDashboard.jsx
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "../styles/adminDashboard.css";

const AdminDashboard = () => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") return <Navigate to="/dashboard" replace />;

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>
      <ul>
        <li>
          <Link to="/admin/tickets">Manage Tickets</Link>
        </li>
        <li>
          <Link to="/admin/articles">Manage Knowledge Base</Link>
        </li>
      </ul>
    </div>
  );
};

export default AdminDashboard;




