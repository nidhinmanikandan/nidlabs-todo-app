import React from "react";
import "./ProfileBox.css";

const ProfileBox = () => {
  return (
    <div className="profile-box">
      <div className="user-inner-box">
        <div className="avatar">NN</div>
        <div className="profile-info">
          <div className="profile-name">Nidhin Nido</div>
          <div className="profile-email">nidhinnido@example.com</div>
        </div>
      </div>
      <div className="logout-button">Logout</div>
    </div>
  );
};

export default ProfileBox;
