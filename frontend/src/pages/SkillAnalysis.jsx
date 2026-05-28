import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function SkillAnalysis() {
  const [analysisData, setAnalysisData] = useState(null);

  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchSkillAnalysis();
  }, []);

  const fetchSkillAnalysis = async () => {
    try {
      const profileResponse = await API.get("/users/profile/");

      const targetRole = profileResponse.data.target_role;

      if (!targetRole) {
        alert("Please select a target role");

        navigate("/career-goal");

        return;
      }

      const response = await API.post("skills/analyze/", {
        target_role: targetRole,
      });
      setAnalysisData(response.data);
    } catch (error) {
      console.error(error);

      if (error.response?.data?.detail) {
        alert("Please upload resume first");

        navigate("/upload");
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Analyzing skills...</h2>;
  }

  if (!analysisData) {
    return <h2>No analysis found</h2>;
  }

  return (
    <div>
      <Navbar/>
      <h1>Skill Analysis</h1>

      <p>
        Understand your role readiness,
        missing skills, roadmap, and
        recommended projects.
      </p>

      <hr/>

      <h2>Traget Role: {analysisData.target_role}</h2>
      <h3>Match Score: {analysisData.match_score}%</h3>
      <hr />
      <h2>Matched Skills</h2>
      {analysisData.missing_skills.length === 0 ? (
        <p>No matched skills</p>
      ) : (
        <ul>
          {analysisData.matched_skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      )}
      <hr />
      <h2>Missing Skills</h2>
      {analysisData.missing_skills.length === 0 ? (
        <p>No missing skills</p>
      ) : (
        <ul>
          {analysisData.missing_skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      )}
      <hr />

      <h2>Learning Roadmap</h2>
      {analysisData.learning_roadmap.length === 0 ? (
        <p>No roadmap available</p>
      ) : (
        <ul>
          {analysisData.learning_roadmap.map((item, index) => (
            <li key={index}>
              <strong>{item.skill}</strong> - {item.reason}
            </li>
          ))}
        </ul>
      )}
      <hr />
      <h2>Recommended Projects</h2>
      {analysisData.recommended_projects.length === 0 ? (
        <p>No project suggestions</p>
      ) : (
        <ul>
          {analysisData.recommended_projects.map((item, index) => (
            <li key={index}>
              <strong>{item.project}</strong>
              <br />
              Skills Covered: {item.skills_covered.join(", ")}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SkillAnalysis;
