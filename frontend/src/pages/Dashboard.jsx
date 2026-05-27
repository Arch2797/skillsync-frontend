import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [hasResume, setHasResume] = useState(null);

  useEffect(() => {
    fetchResumeStatus();
  }, []);

  const fetchResumeStatus = async () => {
    try {
      const response = await API.get("/resume/status/");

      setHasResume(response.data.has_resume);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <Navbar/>
      <h1>SkillSync Dashboard</h1>
      <Link to="/profile">Go to Profile</Link>

      <br />

      <Link to="/upload">Upload Resume</Link>
      <br />

      <Link to="/career-goal">Career Goal</Link>
      <br />

      <h2>Career Insights</h2>

      <Link to="/analysis">View Skill Analysis</Link>
      <br />

      <h3>Resume Status</h3>

      {hasResume === null ? (
        <p>Checking status...</p>
      ) : hasResume ? (
        <p>Resume Uploaded</p>
      ) : (
        <p>No Resume Uploaded</p>
      )}
    </div>
  );
}

export default Dashboard;
