import { useEffect, useState } from "react";
import API from "../services/api";

function Profile() {

    const [profileData, setProfileData] = useState({
        experience_years: 0,
        has_career_gap: false,
        career_gap_months: 0,
        target_role: "",
    });

    useEffect(() => {
        fetchProfile();  
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await API.get(
                "/users/profile/"
            );
            setProfileData(response.data);
        
        } catch (error) {
            console.error(error);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setProfileData({
            ...profileData,

            [name]:
            type === "checkbox"
            ? checked
            : value
        });

    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            await API.put(
                "/users/profile/",
                profileData
            );
            alert("Profile Updated successfully");

        } catch (error) {
            console.error(error);
            alert("Failed to update profile");
        }
    };

    return (
      <div>
        <h1>User Profile</h1>
        <form onSubmit={handleUpdate}>

          <div>
            <lable>Experience Years</lable>
            <br />
            <input
              type="number"
              name="experience_years"
              placeholder="Experience"
              value={profileData.experience_years}
              onChange={handleChange}
            />
          </div>
          <br />

          <div>
            <label>
              Do you have a career gap?
              <input
                type="checkbox"
                name="has_career_gap"
                checked={profileData.has_career_gap}
                onChange={handleChange}
              />
            </label>
          </div>
          <br />

          {profileData.has_career_gap && (
            <div>
              <lable>Career Gap (Months)</lable>
              <br />
              <input
                type="number"
                name="career_gap_months"
                placeholder="Career Gap Months"
                value={profileData.career_gap_months}
                onChange={handleChange}
              />
            </div>
          )}
          <br />

          <div>
            <lable>Target Role</lable>
            <br />
            <input
              type="text"
              name="target_role"
              placeholder="e.g. Backend Developer"
              value={profileData.target_role}
              onChange={handleChange}
            />
          </div>
          <br />

          <button type="submit">Save Profile</button>
          
        </form>
      </div>
    );
}

export default Profile;