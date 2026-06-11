import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

function Dashboard() {
  const [hasResume, setHasResume] = useState(null);

  const [targetRole, setTargetRole] = useState("");

  useEffect(() => {
    fetchResumeStatus();
  }, []);

  const fetchResumeStatus = async () => {
    try {
      const response = await API.get("/resume/status/");

      setHasResume(response.data.has_resume);

      const profileResponse = await API.get("/users/profile/");

      setTargetRole(profileResponse.data.target_role);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="dashboard-container">
        <h1 className="dashboard-title">Dashboard</h1>

        <p className="dashboard-description">
          Welcome to SkillSync. Track your resume, career goal, and skill
          readiness journey.
        </p>

        <hr />

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Profile</h3>

            <p>Update your experience and career gap details.</p>

            <Link to="/profile" className="dashboard-link">
              Go to Profile
            </Link>
          </div>

          <div className="dashboard-card">
            <h3>Career Goal</h3>

            <p>{targetRole ? targetRole : "Not selected"}</p>
            <Link to="/career-goal" className="dashboard-link">
              Update Goal
            </Link>
          </div>

          <div className="dashboard-card">
            <h3>Skill Analysis</h3>

            <p>View your role readiness, roadmap, and recommended projects.</p>
            <Link to="/analysis" className="dashboard-link">
              View Skill Analysis
            </Link>
          </div>

          <div className="dashboard-card">
            <h3>Resume Status</h3>

            {hasResume === null ? (
              <p>Checking status...</p>
            ) : hasResume ? (
              <p>Resume Uploaded</p>
            ) : (
              <p>No Resume Uploaded</p>
            )}

            <Link to="/upload" className="dashboard-link">
              Manage Resume
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
