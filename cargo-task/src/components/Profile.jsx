import React, { useState } from "react";

const Profile = () => {
  const [profileData, setProfileData] = useState({
    username: "john_doe",
    email: "john@example.com",
    firstName: "John",
    lastName: "Doe",
    company: "Tech Solutions Inc.",
  });

  const [edit, setEdit] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setProfileData({ ...profileData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setEdit(false);
    }, 800);
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "30px auto",
        padding: "20px",
        background: "linear-gradient(180deg, #ffffff, #f2f6ff)",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        fontFamily: "Poppins, sans-serif",
        color: "#222", // ✅ Make all text dark for visibility
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#2575fc",
          marginBottom: "20px",
          fontSize: "22px",
        }}
      >
        👤 My Profile
      </h2>

      {edit ? (
        <form onSubmit={handleSubmit}>
          {["username", "email", "firstName", "lastName", "company"].map((f) => (
            <div key={f} style={{ marginBottom: "10px" }}>
              <label
                style={{
                  fontWeight: "600",
                  fontSize: "14px",
                  color: "#111", // ✅ Darker label text
                }}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </label>
              <input
                type={f === "email" ? "email" : "text"}
                name={f}
                value={profileData[f]}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  marginTop: "4px",
                  color: "#222", // ✅ Input text visible
                }}
              />
            </div>
          ))}
          <div style={{ textAlign: "center", marginTop: "15px" }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                background: "linear-gradient(90deg, #ff8a00, #e52e71)",
                color: "#fff",
                border: "none",
                padding: "8px 16px",
                borderRadius: "8px",
                cursor: "pointer",
                marginRight: "8px",
              }}
            >
              {loading ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => setEdit(false)}
              style={{
                background: "linear-gradient(90deg, #2575fc, #6a11cb)",
                color: "#fff",
                border: "none",
                padding: "8px 16px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div style={{ lineHeight: "1.8", color: "#222" }}>
          {Object.entries(profileData).map(([k, v]) => (
            <p key={k}>
              <strong style={{ color: "#111" }}>
                {k.charAt(0).toUpperCase() + k.slice(1)}:
              </strong>{" "}
              {v}
            </p>
          ))}
          <div style={{ textAlign: "center", marginTop: "15px" }}>
            <button
              onClick={() => setEdit(true)}
              style={{
                background: "linear-gradient(90deg, #6a11cb, #2575fc)",
                color: "#fff",
                border: "none",
                padding: "8px 20px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Edit
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
