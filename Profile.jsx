import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Profile.css";

const Profile = () => {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "",
    age: "",
    place: "",
    email: "",
    phone: "",
    education: "",
  });

  const [editMode, setEditMode] = useState(false);

  // 🔹 Load profile from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/users/profile");
        setProfile(res.data);
      } catch (err) {
        console.error("Failed to load profile", err);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      await api.put("/users/profile", profile);
      setEditMode(false);
      alert("Profile updated successfully ✅");
    } catch {
      alert("Failed to update profile");
    }
  };

  return (
    <div className="profile-layout">
      {/* LEFT SIDEBAR */}
      <div className="profile-sidebar">
        <div className="sidebar-icon" onClick={() => navigate("/home")}>
          🏠 <span>Home</span>
        </div>

        <div className="sidebar-icon" onClick={() => setEditMode(true)}>
          ✏️ <span>Edit Profile</span>
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="profile-content">
        <h2 className="profile-heading">My Profile</h2>

        {!editMode ? (
          <div className="profile-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCVk34DPmi_H0yY1SBbd61RJi4WfegVpcwGA&s"
              alt="Profile"
              className="profile-image"
            />

            <p><span>Name</span>{profile.name}</p>
            <p><span>Age</span>{profile.age}</p>
            <p><span>Place</span>{profile.place}</p>
            <p><span>Email</span>{profile.email}</p>
            <p><span>Phone</span>{profile.phone}</p>
            <p><span>Education</span>{profile.education}</p>
          </div>
        ) : (
          <div className="profile-form">
            <input name="name" value={profile.name} onChange={handleChange} placeholder="Name" />
            <input name="age" value={profile.age} onChange={handleChange} placeholder="Age" />
            <input name="place" value={profile.place} onChange={handleChange} placeholder="Place" />
            <input name="email" value={profile.email} onChange={handleChange} placeholder="Email" disabled />
            <input name="phone" value={profile.phone} onChange={handleChange} placeholder="Phone" />
            <input name="education" value={profile.education} onChange={handleChange} placeholder="Education" />

            <button onClick={handleSave}>Save Changes</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;

