import { useState } from "react";
import Menu from "./components/Menu";
import LeftSidebar from "./components/LeftSidebar";
import Post from "./components/post";
import RightSidebar from "./components/RightSidebar";
import Footer from "./components/Footer";
import Profile from "./components/Profile";

export default function App() {
  const [view, setView] = useState("home");

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Menu setView={setView} />
      <div className="w3-container w3-content" style={{ maxWidth: "1400px", marginTop: "80px", flex: 1 }}>
        <div className="w3-row">
          <LeftSidebar />
          {view === "home" ? <Post /> : <Profile />}
          <RightSidebar />
        </div>
      </div>
      <Footer />
    </div>
  );
}