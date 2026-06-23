import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "../styles/profile.css";
import Message from "../components/Message";

function Profile() {
  const [profileData, setProfileData] = useState({
    experience_years: 0,
    has_career_gap: false,
    career_gap_months: 0,
  });

  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await API.get("/users/profile/");
      setProfileData(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setProfileData({
      ...profileData,

      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      await API.put("/users/profile/", profileData);

      setMessage({
        type: "success",
        text: "Profile Updated successfully",
      });
    } catch (error) {
      console.error(error);

      setMessage({
        type: "error",
        text: "Failed to update profile",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="profile-container">
        <h1 className="profile-title">User Profile</h1>

        <p className="profile-description">
          Manage your career background information including experience and
          career gap details.
        </p>

        <hr />
        <div className="profile-card">
          <Message type={message.type} text={message.text} />

          <form onSubmit={handleUpdate}>
            <div className="form-group">
              <label className="form-label">Experience Years</label>
              <input
                type="number"
                name="experience_years"
                placeholder="Experience"
                value={profileData.experience_years}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  name="has_career_gap"
                  checked={profileData.has_career_gap}
                  onChange={handleChange}
                />
                <label>Do you have a career gap?</label>
              </div>
            </div>

            {profileData.has_career_gap && (
              <div className="form-group">
                <label className="form-label">Career Gap (Months)</label>
                <input
                  type="number"
                  name="career_gap_months"
                  value={profileData.career_gap_months}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            )}

            <button type="submit" className="save-btn" disabled={saving}>
              {saving ? "Saving..." : "Save Profile"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
