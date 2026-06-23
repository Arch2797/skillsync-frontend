import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "../styles/skillAnalysis.css";
import Message from "../components/Message";

function SkillAnalysis() {
  const [analysisData, setAnalysisData] = useState(null);

  const [loading, setLoading] = useState(true);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchSkillAnalysis();
  }, []);

  const fetchSkillAnalysis = async () => {
    try {
      const profileResponse = await API.get("/users/profile/");

      const targetRole = profileResponse.data.target_role;

      if (!targetRole) {
        setMessage({
          type: "error",
          text: "Please select a target role first.",
        });

        navigate("/career-goal");

        return;
      }

      const response = await API.post("/skills/analyze/", {
        target_role: targetRole,
      });
      setAnalysisData(response.data);
    } catch (error) {
      console.error(error);

      if (error.response?.data?.detail) {
        setMessage({
          type: "error",
          text: "Please upload a resume before running analysis.",
        });

        navigate("/upload");
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-state">
          <h2>Analyzing Skills...</h2>
          <p>Comparing your resume against role requirements.</p>
        </div>
      </>
    );
  }

  if (!analysisData) {
    return (
      <>
        <Navbar />
        <div className="empty-state">
          <h2>No Analysis Found</h2>
        </div>
      </>
    );
  }

  const getScoreClass = (score) => {
    if (score >= 90) return "score-high";
    if (score >= 70) return "score-medium";
    return "score-low";
  };

  return (
    <div>
      <Navbar />
      <div className="analysis-container">
        <h1 className="analysis-title">Skill Analysis</h1>
        <p className="analysis-description">
          Understand your role readiness, missing skills, roadmap, and
          recommended projects.
        </p>

        <Message type={message.type} text={message.text} />

        <hr />
        <div className="summary-cards">
          <div className="summary-card">
            <h2>Target Role</h2>
            <p>{analysisData.target_role}</p>
          </div>
          <div className="summary-card">
            <h2>Match Score</h2>
            <p
              className={`summary-score ${getScoreClass(
                analysisData.match_score,
              )}`}
            >
              {analysisData.match_score}%
            </p>
          </div>
        </div>

        <div className="skills-section">
          <div className="skill-card">
            <h2>Matched Skills</h2>
            {analysisData.matched_skills.length === 0 ? (
              <p>No matched skills</p>
            ) : (
              <ul className="skill-list">
                {analysisData.matched_skills.map((skill, index) => (
                  <li key={index}>✅ {skill}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="skill-card">
            <h2>Missing Skills</h2>
            {analysisData.missing_skills.length === 0 ? (
              <p>No missing skills</p>
            ) : (
              <ul className="skill-list">
                {analysisData.missing_skills.map((skill, index) => (
                  <li key={index}> ❌ {skill}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="roadmap-section">
          <h2>Learning Roadmap</h2>
          {analysisData.learning_roadmap.length === 0 ? (
            <p>No roadmap available</p>
          ) : (
            analysisData.learning_roadmap.map((item, index) => (
              <div key={index} className="roadmap-card">
                <strong>{item.skill}</strong>
                <p> {item.reason} </p>
              </div>
            ))
          )}
        </div>

        <div className="project-section">
          <h2>Recommended Projects</h2>
          {analysisData.recommended_projects.length === 0 ? (
            <p>No project suggestions</p>
          ) : (
            analysisData.recommended_projects.map((item, index) => (
              <div key={index} className="project-card">
                <strong>{item.project}</strong>
                <p>Skills Covered: {item.skills_covered.join(", ")} </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default SkillAnalysis;
