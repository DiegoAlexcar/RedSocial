import { useState } from "react";

export default function Menu({ setView }) {
  const [openMenu, setOpenMenu] = useState(false);
  const [openNotifications, setOpenNotifications] = useState(false);

  const notifications = [
    { id: 1, text: "Juan comentó tu publicación" },
    { id: 2, text: "María le dio like a tu foto" },
    { id: 3, text: "Tienes una nueva solicitud de amistad" },
    { id: 4, text: "Pedro te mencionó en un comentario" },
  ];

  return (
    <>
      <div className="w3-top">
        <div className="w3-bar w3-theme-d2 w3-large">

          {/* Menú responsive */}
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="w3-bar-item w3-button w3-hide-large w3-right"
          >
            <i className="fa fa-bars"></i>
          </button>

          {/* Logo */}
          <button
            onClick={() => setView("profile")}
            className="w3-bar-item w3-button w3-theme-d4"
          >
            <i className="fa fa-home"></i> Logo
          </button>

          {/* Home */}
          <button
            onClick={() => setView("home")}
            className="w3-bar-item w3-button w3-hide-small"
          >
            <i className="fa fa-globe"></i>
          </button>

          <button className="w3-bar-item w3-button w3-hide-small">
            <i className="fa fa-user"></i>
          </button>

          <button className="w3-bar-item w3-button w3-hide-small">
            <i className="fa fa-envelope"></i>
          </button>
{/* 🔔 Notificaciones con hover */}
          <div
            className="w3-hide-small"
            style={{ display: "inline-block", position: "relative", zIndex: 1000 }}
            onMouseEnter={() => setOpenNotifications(true)}
            onMouseLeave={() => setOpenNotifications(false)}
          >
            <button className="w3-bar-item w3-button w3-padding-large">
              <i className="fa fa-bell"></i>
              <span className="w3-badge w3-right w3-small w3-green">
                {notifications.length}
              </span>
            </button>

            {openNotifications && (
              <div
                className="w3-card-4 w3-bar-block w3-white"
                style={{
                  position: "fixed",
                  top: "50px",
                  left: 0,
                  width: "300px",
                  zIndex: 9999,
                }}
              >
                {notifications.map((n) => (
                  <a key={n.id} href="#" className="w3-bar-item w3-button">
                    {n.text}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Avatar */}
          <a href="#"
            className="w3-bar-item w3-button w3-hide-small w3-right w3-padding-large w3-hover-white"
            title="My Account"
          >
            <img
              src="https://www.w3schools.com//w3images/avatar2.png"
              className="w3-circle"
              style={{ height: "23px", width: "23px" }}
              alt="Avatar"
            />
          </a>

        </div>
      </div>

      {/* Navbar mobile */}
      {openMenu && (
        <div className="w3-bar-block w3-theme-d2 w3-large" style={{ marginTop: "46px" }}>
          <a href="#" className="w3-bar-item w3-button w3-padding-large">Link 1</a>
          <a href="#" className="w3-bar-item w3-button w3-padding-large">Link 2</a>
          <a href="#" className="w3-bar-item w3-button w3-padding-large">Link 3</a>
          <button
            onClick={() => setView("profile")}
            className="w3-bar-item w3-button w3-padding-large"
          >
            My Profile
          </button>
        </div>
      )}
    </>
  );
}