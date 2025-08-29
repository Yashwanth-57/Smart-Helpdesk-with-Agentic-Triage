// frontend/src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AgentDashboard from "./pages/AgentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminTickets from "./pages/AdminTickets";
import AdminArticles from "./pages/AdminArticles";
import TicketDetail from "./pages/TicketDetail";
import CreateTicket from "./pages/CreateTicket";
import NotFound from "./pages/NotFound";

// Components
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";

// Auth
import { useAuth } from "./contexts/AuthContext";

const App = () => {
  const { user } = useAuth();

  return (
    <>
      {/* Show Navbar only if logged in */}
      {user && <Navbar />}

      <Routes>
        {/* Root */}
        
      <Route path="/" element={<Home />} />

       

        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User dashboard */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* Create Ticket for normal users only */}
        <Route
          path="/create-ticket"
          element={
            <PrivateRoute>
              <CreateTicket />
            </PrivateRoute>
          }
        />

        {/* Ticket details for all logged in users */}
        <Route
          path="/ticket/:id"
          element={
            <PrivateRoute>
              <TicketDetail />
            </PrivateRoute>
          }
        />

        {/* Agent dashboard (admin can also access if needed) */}
        <Route
          path="/agent"
          element={
            <PrivateRoute agentOnly>
              <AgentDashboard />
            </PrivateRoute>
          }
        />

        {/* Admin dashboard */}
        <Route
          path="/admin"
          element={
            <PrivateRoute adminOnly>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/tickets"
          element={
            <PrivateRoute adminOnly>
              <AdminTickets />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/articles"
          element={
            <PrivateRoute adminOnly>
              <AdminArticles />
            </PrivateRoute>
          }
        />

        {/* Catch-all */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default App;








