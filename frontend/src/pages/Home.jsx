// src/pages/Home.jsx
import { Link } from "react-router-dom";
import "../styles/home.css";

const Home = () => {
  return (
    <div className="home-container">
  <h1>Welcome to Support Desk</h1>
  <div className="home-buttons">
    <Link to="/login">
      <button>Login</button>
    </Link>
    <Link to="/register">
      <button>Register</button>
    </Link>
  </div>
</div>

  );
};

export default Home;

