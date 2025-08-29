// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        {user?.role === "user" && (
          <Link to="/dashboard" style={styles.link}>Dashboard</Link>
        )}
        {user?.role === "agent" && (
          <Link to="/agent" style={styles.link}>Agent Dashboard</Link>
        )}
        {user?.role === "admin" && (
          <Link to="/admin" style={styles.link}>Admin Dashboard</Link>
        )}
      </div>

      <div style={styles.right}>
        {user ? (
          <>
            <span style={styles.userText}>
              {user.name || user.email}
            </span>
            <button style={styles.button} onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#222",
    color: "#fff",
  },
  left: {
    display: "flex",
    gap: "15px",
  },
  right: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold",
  },
  button: {
    padding: "5px 10px",
    background: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  userText: {
    fontWeight: "bold",
  },
};

export default Navbar;







