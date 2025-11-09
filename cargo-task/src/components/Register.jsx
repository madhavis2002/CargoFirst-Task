import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { authAPI } from "../services/api";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [load, setLoad] = useState(false);
  const nav = useNavigate();
  const { login } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setError("Passwords do not match");
    setLoad(true);
    try {
      // Try registration with retry mechanism
      let res;
      let attempts = 0;
      const maxAttempts = 3;
      
      while (attempts < maxAttempts) {
        try {
          res = await authAPI.register({ 
            username: form.username, 
            email: form.email, 
            password: form.password 
          });
          break; // Success, exit the loop
        } catch (err) {
          attempts++;
          if (attempts >= maxAttempts) {
            throw err; // Re-throw if max attempts reached
          }
          // Wait 1 second before retrying
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }
      
      login(res, res.token);
      nav("/dashboard/jobs");
    } catch (err) {
      console.error('Registration error:', err);
      setError(err.message || "Registration failed. Please try again.");
    }
    setLoad(false);
  };

  return (
    <div style={bgStyle}>
      <form onSubmit={submit} style={cardStyle}>
        <h2 style={{ color: "#333", marginBottom: 15 }}>Create Account</h2>
        {error && <p style={{ color: "red", margin: 0 }}>{error}</p>}
        <input placeholder="Username" name="username" required style={inputStyle}
          onChange={(e) => setForm({ ...form, username: e.target.value })} />
        <input placeholder="Email" name="email" type="email" required style={inputStyle}
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Password" name="password" type="password" required style={inputStyle}
          onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <input placeholder="Confirm Password" name="confirm" type="password" required style={inputStyle}
          onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
        <button disabled={load} style={btnStyle}>
          {load ? "Registering..." : "Register"}
        </button>
        <p style={{ marginTop: 10, color: "#555" }}>
          Already have an account?{" "}
          <Link to="/" style={{ color: "#667eea" }}>Login</Link>
        </p>
      </form>
    </div>
  );
}

const bgStyle = {
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "linear-gradient(135deg,#667eea,#764ba2)",
};

const cardStyle = {
  background: "#fff",
  padding: 30,
  borderRadius: 15,
  width: 280,
  boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
  textAlign: "center",
};

const inputStyle = {
  width: "100%",
  margin: "8px 0",
  padding: "10px",
  borderRadius: 8,
  border: "1px solid #ccc",
  outline: "none",
};

const btnStyle = {
  ...inputStyle,
  background: "#667eea",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
};
