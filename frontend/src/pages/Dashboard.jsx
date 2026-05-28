import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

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
      <h1>Dashboard</h1>

      <p>
        Welcome to SkillSync. Track your resume, career goal, and skill
        readiness journey.
      </p>

      <hr />

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexwrap: "wrap",
          marginTop: "20px",
        }}
      >
        <div
          style={{
            border: "1px solid lightgray",
            padding: "20px",
            width: "250px",
            borderRadius: "10px",
          }}
        >
          <h3>Profile</h3>

          <p>Update your experience and career gap details.</p>

          <Link to="/profile">Go to Profile</Link>
        </div>

        <div
          style={{
            border: "1px solid lightgray",
            padding: "20px",
            width: "250px",
            borderRadius: "10px",
          }}
        >
          <h3>Career Goal</h3>

          <p>{targetRole ? targetRole : "Not selected"}</p>
          <Link to="/career-goal">Update Goal</Link>
        </div>

        <div
          style={{
            border: "1px solid lightgray",
            padding: "20px",
            width: "250px",
            borderRadius: "10px",
          }}
        >
          <h3>Skill Analysis</h3>

          <p>View your role readiness, roadmap, and recommended projects.</p>
          <Link to="/analysis">View Skill Analysis</Link>
        </div>

        <div
          style={{
            border: "1px solid lightgray",
            padding: "20px",
            width: "250px",
            borderRadius: "10px",
          }}
        >
          <h3>Resume Status</h3>

          {hasResume === null ? (
            <p>Checking status...</p>
          ) : hasResume ? (
            <p>Resume Uploaded</p>
          ) : (
            <p>No Resume Uploaded</p>
          )}

          <Link to="/upload">Manage Resume</Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
