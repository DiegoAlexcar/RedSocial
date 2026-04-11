import React from "react";

export default function Profile() {
  return (
    <div className="w3-col m7">

      <div className="w3-card w3-white w3-round w3-margin">
        <div className="w3-container w3-padding">

          <h3>My Profile</h3>

          <img
            src="https://www.w3schools.com/w3images/avatar3.png"
            className="w3-circle w3-margin-bottom"
            style={{ width: "120px" }}
          />

          <p><i className="fa fa-pencil"></i> Designer, UI</p>
          <p><i className="fa fa-home"></i> London, UK</p>
          <p><i className="fa fa-birthday-cake"></i> April 1, 1988</p>

        </div>
      </div>

      {/* publicaciones del perfil */}
      <div className="w3-card w3-white w3-round w3-margin">
        <div className="w3-container">
          <p>This is your profile content...</p>
        </div>
      </div>

    </div>
  );
}