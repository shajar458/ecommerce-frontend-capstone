import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import "./Navbar.css";

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme(); // 🔥 use theme

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Capstone Project
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/checkout">Checkout</Link>
        <Link to="/feedback">Feedback</Link>

        {/* 🌙 DARK MODE TOGGLE */}
        <button className="navbar-btn" onClick={toggleTheme}>
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>

        {!isAuthenticated ? (
  <div className="auth-buttons">
    <Link to="/login">
      <button className="navbar-btn login-btn">Login</button>
    </Link>
    <Link to="/signup">
      <button className="navbar-btn signup-btn">Sign Up</button>
    </Link>
  </div>
) : (
  <button className="navbar-btn logout-btn" onClick={logout}>
    Logout
  </button>
)}

        
      </div>
    </nav>
  );
};

export default Navbar;
