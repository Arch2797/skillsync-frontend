import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2 className="navbar-title">SkillSync</h2>
      <div className="navbar-links">
        <Link to="/dashboard" className="nav-link">Dashboard</Link>
        {" | "}
        <Link to="/profile" className="nav-link">Profile</Link>
        {" | "}
        <Link to="/upload" className="nav-link">Resume</Link>
        {" | "}
        <Link to="/career-goal" className="nav-link">Career Goal</Link>
        {" | "}
        <Link to="/analysis" className="nav-link">Analysis</Link>
        {" | "}
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
