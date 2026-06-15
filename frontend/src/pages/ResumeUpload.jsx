import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "../styles/resumeUpload.css";

function ResumeUpload() {
  const [file, setFile] = useState(null);

  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      alert("Only PDF files are allowed");

      return;
    }

    setFile(selectedFile);
    setMessage("");
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a PDF");

      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("file", file);

      const response = await API.post("/resume/upload/", formData);

      setMessage(response.data.message);
    } catch (error) {
      console.error(error);

      setMessage(error.response?.data?.error || "Resume upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="resume-container">
        <h1 className="resume-title">Upload Resume</h1>

        <p className="resume-description">
          Upload your latest resume in PDF format so SkillSync can analyze your
          skills and career readiness.
        </p>

        <hr />
        <div className="resume-card">
          <form onSubmit={handleUpload}>
            <label className="resume-label">Upload Resume (PDF only)</label>
            <br />
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="resume-input"
            />
            <br />
            <button type="submit" disabled={loading} className="upload-btn">
              {loading ? "Uploading..." : "Upload Resume"}
            </button>
          </form>
          <br />

          {message && <p className="message">{message}</p>}
        </div>
      </div>
    </div>
  );
}

export default ResumeUpload;
