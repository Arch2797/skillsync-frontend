import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function CareerGoal() {
  const [targetRole, setTargetRole] = useState("");

  const [roles, setRoles] = useState([]);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const saveTargetRole = async (selectedRole) => {
    try {
      const profileResponse = await API.get("/users/profile");

      const profileData = profileResponse.data;

      await API.put("/users/profile/", {
        ...profileData,
        target_role: selectedRole,
      });

      alert(`Target role set to ${selectedRole}`);

      navigate("/analysis");
    } catch (error) {
      console.error(error);

      alert("Failed to save target role");
    }
  };

  const handleManualRole = async () => {
    if (!targetRole.trim()) {
      alert("Please enter target role");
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

      alert("Please upload resume first");
      navigate("/upload");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar/>
      <h1>Career Goal</h1>

      <p>
        Choose your target role manually or get recommendations based on your
        resume.
      </p>

      <hr />
      
      <h2>I Know My Target Role</h2>

      <label>Select Target Role</label>

      <br />

      <select
        value={targetRole}
        onChange={(e) => setTargetRole(e.target.value)}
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

        <option value="Cyber Security Engineer">Cyber Security Engineer</option>

        <option value="QA / Test Engineer">QA / Test Engineer</option>
      </select>
      <br />

      <button onClick={handleManualRole}>Analyze Skills</button>
      <hr />

      <h2>Not Sure About Role?</h2>
      <button onClick={handleRecommendations}>Get Role Recommendations</button>
      <br />

      {loading && <p>Finding best roles...</p>}

      {roles.map((item, index) => (
        <div
          key={index}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{item.role}</h3>
          <p>Match Score: {item.match_score}%</p>

          <button onClick={() => saveTargetRole(item.role)}>Choose Role</button>
        </div>
      ))}
    </div>
  );
}

export default CareerGoal;
