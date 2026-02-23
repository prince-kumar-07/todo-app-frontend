import { useEffect, useState } from "react";
import "./Profile.css";
import { AppContext } from "../context/AppContext";
import { useContext } from "react";

function Profile() {

   const { user } = useContext(AppContext);

  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmNewPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log("Password Change:", passwordData);
  };

  return (
    <div className="profile-wrapper">
      <div className="profile-container">

        {/* Profile Info */}
        <div className="profile-card">
          <img src={user.profileImage} alt="Profile" />
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <span>{user.phone}</span>
        </div>

        {/* Password Change Card */}
        <div className="password-card">
          <h3>Change Password 🔐</h3>

          <form onSubmit={handleSubmit}>

            <div className="input-group">
              <input
                type={showOld ? "text" : "password"}
                name="oldPassword"
                placeholder="Old Password"
                required
                onChange={handleChange}
              />
              <button type="button" onClick={() => setShowOld(!showOld)}>
                👁
              </button>
            </div>

            <div className="input-group">
              <input
                type={showNew ? "text" : "password"}
                name="newPassword"
                placeholder="New Password"
                required
                onChange={handleChange}
              />
              <button type="button" onClick={() => setShowNew(!showNew)}>
                👁
              </button>
            </div>

            <div className="input-group">
              <input
                type={showConfirm ? "text" : "password"}
                name="confirmNewPassword"
                placeholder="Confirm New Password"
                required
                onChange={handleChange}
              />
              <button type="button" onClick={() => setShowConfirm(!showConfirm)}>
                👁
              </button>
            </div>

            <button type="submit" className="update-btn">
              Update Password
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}

export default Profile;