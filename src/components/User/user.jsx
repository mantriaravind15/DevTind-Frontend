
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import "./user.css";

const User = () => {
  const [userInfo, setUserInfo] = useState({});
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Logout function
  const onLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/login", { replace: true });
  };

  // Fetch user profile
  useEffect(() => {
    const getUsers = async () => {
      const token = Cookies.get("jwt_token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const url = "http://localhost:3000/user/profile/";

        const options = {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const response = await fetch(url, options);

        if (response.status === 401 || response.status === 403) {
          Cookies.remove("jwt_token");
          navigate("/login", { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to fetch profile");
        }

        const data = await response.json();

        setUserInfo(data);
      } catch (error) {
        console.error("Profile error:", error);
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, [navigate]);

  if (loading) {
    return <div className="loading">Loading profile...</div>;
  }

  return (
    <div className="user-container">
      <div className="profile-card">

        <div className="profile-header">
          <img
            src={
              userInfo.profileUrl ||
              "https://placehold.co/120x120?text=Profile"
            }
            alt="profile"
            className="profile-image"
          />

          <h1>
            {userInfo.firstName} {userInfo.lastName}
          </h1>

          <p>Welcome to your profile</p>
        </div>

        <div className="info-section">
          <h2 className="section-title">
            Personal Information
          </h2>

          <div className="info-item">
            <p>Full Name</p>
            <p>
              {userInfo.firstName} {userInfo.lastName}
            </p>
          </div>

          <div className="info-item">
            <p>Email Address</p>
            <p>{userInfo.emailId}</p>
          </div>

          <div className="info-item">
            <p>Phone Number</p>
            <p>{userInfo.number}</p>
          </div>
        </div>

        <div className="settings-section">
          <h2>Account Settings</h2>

          <button className="password-btn" type="button">
            Change Password →
          </button>
        </div>

        <div className="logout-section">
          <button
            className="profile-logout-btn"
            type="button"
            onClick={onLogout}
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
};

export default User;
