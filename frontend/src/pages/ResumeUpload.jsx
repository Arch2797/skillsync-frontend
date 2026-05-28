import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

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
      <Navbar/>
      <h1>Upload Resume</h1>

      <p>
        Upload your latest resume in PDF
        format so SkillSync can analyze
        your skills and career readiness.
      </p>

      <hr/>

      <form onSubmit={handleUpload}>
        <label>Upload Resume (PDF only)</label>
        <br />
        <input type="file" accept=".pdf" onChange={handleFileChange} />
        <br />
        <button type="submit">
          {loading ? "Uploading..." : "Upload Resume"}
        </button>
      </form>
      <br />

      {message && <p>{message}</p>}
    </div>
  );
}

export default ResumeUpload;
