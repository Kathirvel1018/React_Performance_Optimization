import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <span className="navbar-brand">🏥 HealthCare</span>
      <Link to="/"         className={`nav-link ${isActive("/")         ? "active" : ""}`}>Dashboard</Link>
      <Link to="/patients" className={`nav-link ${isActive("/patients") ? "active" : ""}`}>Patients</Link>
      <Link to="/doctors"  className={`nav-link ${isActive("/doctors")  ? "active" : ""}`}>Doctors</Link>
    </nav>
  );
}

export default Navbar;
