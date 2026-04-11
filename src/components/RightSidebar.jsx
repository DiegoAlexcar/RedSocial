import React from 'react';

export default function RightSidebar() {
  return (
    <div className="w3-col m2">

      <div className="w3-card w3-round w3-white w3-center">
        <div className="w3-container">
          <p>Upcoming Events:</p>
          <img src="https://www.w3schools.com/w3images/forest.jpg" style={{ width: "100%" }} alt="" />
          <p><strong>Holiday</strong></p>
          <p>Friday 15:00</p>
          <button className="w3-button w3-block w3-theme-l4">Info</button>
        </div>
      </div>

      <br />

      <div className="w3-card w3-round w3-white w3-center">
        <div className="w3-container">
          <p>Friend Request</p>
          <img src="https://www.w3schools.com/w3images/avatar6.png" alt="" style={{ width: "50%" }} />
          <br />
          <span>Jane Doe</span>
          <div className="w3-row">
            <div className="w3-half">
              <button className="w3-button w3-green w3-block">Accept</button>
            </div>
            <div className="w3-half">
              <button className="w3-button w3-red w3-block">Decline</button>
            </div>
          </div>
        </div>
      </div>

      <br />

      <div className="w3-card w3-round w3-white w3-padding-16 w3-center">
        <p>ADS</p>
      </div>

      <br />

      <div className="w3-card w3-round w3-white w3-padding-32 w3-center">
        <i className="fa fa-bug w3-xxlarge"></i>
      </div>

    </div>
  );
}