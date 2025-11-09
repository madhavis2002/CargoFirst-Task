import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { authAPI } from "../services/api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [load, setLoad] = useState(false);
  const nav = useNavigate();
  const { login } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    setLoad(true);
    try {
      // Try login with retry mechanism
      let res;
      let attempts = 0;
      const maxAttempts = 3;
      
      while (attempts < maxAttempts) {
        try {
          res = await authAPI.login(form);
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
      console.error('Login error:', err);
      setError(err.message || "Login failed. Please check your credentials and try again.");
    }
    setLoad(false);
  };

  return (
    <div style={{
      height: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(135deg,#667eea,#764ba2)"
    }}>
      <form onSubmit={submit} style={{
        background: "#fff", padding: 30, borderRadius: 15, width: 280,
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)", textAlign: "center"
      }}>
        <h2 style={{ color: "#333", marginBottom: 15 }}>Welcome Back</h2>
        {error && <p style={{ color: "red", margin: 0 }}>{error}</p>}
        <input type="email" name="email" placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required style={inputStyle} />
        <input type="password" name="password" placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required style={inputStyle} />
        <button disabled={load} style={{
          ...inputStyle, background: "#667eea", color: "#fff", fontWeight: "bold", cursor: "pointer"
        }}>
          {load ? "Logging in..." : "Login"}
        </button>
        <p style={{ marginTop: 10, color: "#555" }}>
          No account? <Link to="/register" style={{ color: "#667eea" }}>Register</Link>
        </p>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%", margin: "8px 0", padding: "10px", borderRadius: 8,
  border: "1px solid #ccc", outline: "none"
};
