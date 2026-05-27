import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    navigate("/");
  };

  return (
    <nav
      styel={{
        borderBottom: "1px solid lightgray",
        padding: "15px",
        marginBottom: "25px",
      }}
    >
      <h2>SkillSync</h2>
      <div>
        <Link to="/dashboard">Dashboard</Link>
        {" | "}
        <Link to="/profile">Profile</Link>
        {" | "}
        <Link to="/upload">Resume</Link>
        {" | "}
        <Link to="/career-goal">Career Goal</Link>
        {" | "}
        <Link to="/analysis">Analysis</Link>
        {" | "}
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
