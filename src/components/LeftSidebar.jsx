import React, { useState } from 'react';

function ProfileAlert() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="w3-container w3-display-container w3-round w3-theme-l4 w3-border w3-theme-border w3-margin-bottom w3-hide-small">
      <button
        onClick={() => setVisible(false)}
        className="w3-button w3-theme-l3 w3-display-topright"
      >
        <i className="fa fa-remove"></i>
      </button>
      <p><strong>Hey!</strong></p>
      <p>People are looking at your profile. Find out who.</p>
    </div>
  );
}

export default function LeftSidebar() {
  return (
    <div className="w3-col m3">

      {/* Profile */}
      <div className="w3-card w3-round w3-white">
        <div className="w3-container">
          <h4 className="w3-center">My Profile</h4>
          <p className="w3-center">
            <img
              src="https://www.w3schools.com/w3images/avatar3.png"
              className="w3-circle"
              style={{ height: "106px", width: "106px" }}
              alt="Avatar"
            />
          </p>
          <hr />
          <p><i className="fa fa-pencil"></i> Designer, UI</p>
          <p><i className="fa fa-home"></i> London, UK</p>
          <p><i className="fa fa-birthday-cake"></i> April 1, 1988</p>
        </div>
      </div>

      <br />

      {/* Menu */}
      <div className="w3-card w3-round">
        <div className="w3-white">
          <button className="w3-button w3-block w3-theme-l1">My Groups</button>
          <button className="w3-button w3-block w3-theme-l1">My Events</button>
          <button className="w3-button w3-block w3-theme-l1">My Photos</button>

          <div className="w3-row-padding w3-margin-top">
            <div className="w3-half">
              <img src="https://www.w3schools.com/w3images/lights.jpg" style={{ width: "100%" }} alt="" />
            </div>
            <div className="w3-half">
              <img src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: "100%" }} alt="" />
            </div>
          </div>
        </div>
      </div>

      <br />

      {/* Interests */}
      <div className="w3-card w3-round w3-white w3-hide-small">
        <div className="w3-container">
          <p>Interests</p>
        </div>
      </div>

      <br />

      {/* Alert */}
      <ProfileAlert />

    </div>
  );
}