import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import "../styles/auth.css";
import Message from "../components/Message";

function Login() {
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

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const response = await API.post("/auth/login/", formData);

      localStorage.setItem("access", response.data.access);

      localStorage.setItem("refresh", response.data.refresh);

      setMessage({
        type: "success",
        text: "Login successful",
      });

      navigate("/dashboard");
    } catch (error) {
      console.error(error);

      setMessage({
        type: "error",
        text: "Invalid email or password",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">SkillSync Login</h1>
        <p className="auth-description">
          Sign in to continue your career growth journey.
        </p>

        <Message type={message.type} text={message.text} />

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Email</label>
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
            <label className="form-label">Password</label>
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
            {loading ? "Logging In..." : "Login"}
          </button>
        </form>

        <div className="auth-footer">
          <Link to="/signup">Don't have an account? Signup</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
