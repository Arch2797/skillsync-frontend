import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import "../styles/auth.css";
import Message from "../components/Message";

function Signup() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await API.post("/users/signup/", formData);

      setMessage({
        type: "success",
        text: "Signup successful",
      });

      navigate("/");
    } catch (error) {
      console.error(error);

      setMessage({
        type: "error",
        text: "Signup failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">SkillSync Signup</h1>
        <p className="auth-description">
          Create your account and start analyzing your career readiness.
        </p>

        <Message type={message.type} text={message.text} />

        <form onSubmit={handleSignup}>
          <div className="form-group">
            <label className="form-label"> Email </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label"> Password </label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Creating Account..." : "Signup"}
          </button>
        </form>

        <div className="auth-footer">
          <Link to="/">Already have account? Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
