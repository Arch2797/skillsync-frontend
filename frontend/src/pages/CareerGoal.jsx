import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "../styles/careerGoal.css";
import Message from "../components/Message";

function CareerGoal() {
  const [targetRole, setTargetRole] = useState("");

  const [roles, setRoles] = useState([]);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const navigate = useNavigate();

  const saveTargetRole = async (selectedRole) => {
    try {
      const profileResponse = await API.get("/users/profile/");

      const profileData = profileResponse.data;

      await API.put("/users/profile/", {
        ...profileData,
        target_role: selectedRole,
      });

      setMessage({
        type: "success",
        text: `Target role set to ${selectedRole}`,
      });

      navigate("/analysis");
    } catch (error) {
      console.error(error);

      setMessage({
        type: "error",
        text: "Failed to save target role",
      });
    }
  };

  const handleManualRole = async () => {
    if (!targetRole.trim()) {
      setMessage({
        type: "error",
        text: "Please select a target role",
      });

      return;
    }
    saveTargetRole(targetRole);
  };

  const handleRecommendations = async () => {
    try {
      setLoading(true);

      const response = await API.get("/skills/recommend-role/");
      setRoles(response.data.recommended_roles);
    } catch (error) {
      console.error(error);

      setMessage({
        type: "error",
        text: "Please upload a resume first",
      });

      navigate("/upload");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="career-container">
        <h1 className="career-title">Career Goal</h1>

        <p className="career-description">
          Choose your target role manually or get recommendations based on your
          resume.
        </p>

        <hr />
        <div className="goal-sections">
          <div className="goal-card">
            <Message type={message.type} text={message.text} />

            <h2>I Know My Target Role</h2>

            <label className="goal-label">Select Target Role</label>

            <select
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="goal-select"
            >
              <option value="">Select Target Role</option>

              <option value="Backend Developer">Backend Developer</option>

              <option value="Frontend Developer">Frontend Developer</option>

              <option value="Full Stack Developer">Full Stack Developer</option>

              <option value="Data Scientist">Data Scientist</option>

              <option value="Data Analyst">Data Analyst</option>

              <option value="Machine Learning Engineer">
                Machine Learning Engineer
              </option>

              <option value="DevOps Engineer">DevOps Engineer</option>

              <option value="Cloud Engineer">Cloud Engineer</option>

              <option value="Cyber Security Engineer">
                Cyber Security Engineer
              </option>

              <option value="QA / Test Engineer">QA / Test Engineer</option>
            </select>

            <button className="goal-btn" onClick={handleManualRole}>
              Analyze Skills
            </button>
          </div>

          <div className="goal-card">
            <h2>Not Sure About Role?</h2>
            <p>
              Get personalized recommendations based on your uploaded resume.
            </p>
            <button
              className="goal-btn"
              onClick={handleRecommendations}
              disabled={loading}
            >
              {loading ? "Finding Roles..." : "Get Recommendations"}
            </button>

            <div className="roles-container">
              {roles.map((item, index) => (
                <div key={index} className="role-card">
                  <h3>{item.role}</h3>
                  <p>Match Score: {item.match_score}%</p>

                  <button
                    className="role-btn"
                    onClick={() => saveTargetRole(item.role)}
                  >
                    Choose Role
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CareerGoal;
