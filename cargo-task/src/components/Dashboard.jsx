import React from "react";
import { Outlet, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={layout}>
      {/* Sidebar */}
      <aside style={sidebar}>
        <div style={logoContainer}>
          <div style={logoCircle}>🚚</div>
          <h2 style={logoText}>
            Cargo<span style={{ color: "#ffd369" }}>Task</span>
          </h2>
          <p style={tagline}>Manage. Deliver. Grow.</p>
        </div>

        <nav>
          <ul style={navList}>
            <li><Link to="/dashboard/jobs" style={navLink}>📋 Job Posted</Link></li>
            <li><Link to="/dashboard/profile" style={navLink}>👤 Profile</Link></li>
            <li><Link to="/dashboard/analysis" style={navLink}>📊 Customer Analysis</Link></li>
          </ul>
        </nav>

        <button onClick={handleLogout} style={logoutBtn}>🚪 Logout</button>
      </aside>

      {/* Main Section */}
      <main style={main}>
        <header style={header}>
          <h1 style={{ margin: 0, color: "#333" }}>Dashboard</h1>
        </header>
        <section style={content}>
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default Dashboard;

/* 🎨 Inline Styles */
const layout = {
  display: "flex",
  height: "100vh",
  fontFamily: "Poppins, sans-serif",
  background: "linear-gradient(135deg,rgb(49, 93, 238) 0%, #fdf2f8 100%)", // 🌈 Double color gradient
};

const sidebar = {
  width: "250px",
  background: "linear-gradient(180deg,rgb(190, 131, 95), #9921e8)",
  color: "#fff",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  padding: "25px 20px",
  boxShadow: "4px 0 10px rgba(0,0,0,0.15)",
  borderTopRightRadius: "20px",
};

const logoContainer = {
  textAlign: "center",
  marginBottom: "30px",
};

const logoCircle = {
  width: "55px",
  height: "55px",
  margin: "0 auto 10px",
  background: "rgba(255,255,255,0.15)",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "26px",
  boxShadow: "0 0 10px rgba(255,255,255,0.2)",
};

const logoText = {
  fontSize: "1.8rem",
  fontWeight: "bold",
  margin: 0,
  background: "linear-gradient(90deg, #ffffff, #ffd369)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  textShadow: "0 2px 6px rgba(0,0,0,0.3)",
};

const tagline = {
  fontSize: "0.8rem",
  opacity: 0.8,
  letterSpacing: "0.5px",
};

const navList = {
  listStyle: "none",
  padding: 0,
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const navLink = {
  color: "#fff",
  textDecoration: "none",
  fontWeight: "500",
  padding: "10px 14px",
  borderRadius: "8px",
  transition: "0.3s",
  background: "rgba(255,255,255,0.1)",
};
navLink[":hover"] = { background: "rgba(255,255,255,0.25)" };

const logoutBtn = {
  ...navLink,
  border: "none",
  cursor: "pointer",
  textAlign: "center",
  background: "linear-gradient(90deg, #ff8a00, #e52e71)",
  fontWeight: "bold",
};

const main = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  borderTopLeftRadius: "20px",
};

const header = {
  background: "#fff",
  padding: "15px 30px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  borderTopLeftRadius: "20px",
};

const content = {
  padding: "30px",
  flex: 1,
  overflowY: "auto",
};
