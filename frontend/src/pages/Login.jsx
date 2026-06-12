import React, { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [btnHover, setBtnHover] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );

    console.log(response.data);

    localStorage.setItem("token", response.data.token);

    alert("Login Successful");

    window.location.href = "/dashboard";
  } catch (error) {
    console.error(error);

    alert("Invalid Credentials");
  }
};

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      background: "linear-gradient(135deg,#0f172a 0%,#0ea5a9 60%,#7c3aed 100%)",
      fontFamily: "Inter, Roboto, system-ui, -apple-system, 'Segoe UI', sans-serif",
    },
    card: {
      width: "min(420px, 100%)",
      borderRadius: 12,
      padding: "28px",
      boxShadow: "0 10px 30px rgba(2,6,23,0.5)",
      background: "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
      color: "white",
    },
    title: {
      margin: 0,
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: "-0.2px",
    },
    subtitle: {
      marginTop: 6,
      marginBottom: 18,
      color: "#cbd5e1",
      fontSize: 13,
    },
    formGroup: {
      marginBottom: 14,
    },
    label: {
      display: "block",
      marginBottom: 8,
      fontSize: 13,
      color: "#e2e8f0",
    },
    input: {
      width: "100%",
      padding: "12px 14px",
      borderRadius: 8,
      border: "1px solid rgba(255,255,255,0.12)",
      background: "rgba(255,255,255,0.02)",
      color: "white",
      outline: "none",
      fontSize: 14,
      boxSizing: "border-box",
    },
    button: {
      width: "100%",
      padding: "12px 14px",
      borderRadius: 10,
      border: "none",
      cursor: "pointer",
      fontWeight: 600,
      fontSize: 15,
      transition: "transform 120ms ease, box-shadow 120ms ease, opacity 120ms",
      boxShadow: btnHover
        ? "0 8px 20px rgba(124,58,237,0.28)"
        : "0 6px 16px rgba(2,6,23,0.4)",
      transform: btnHover ? "translateY(-2px)" : "translateY(0)",
      background: btnHover ? "linear-gradient(90deg,#7c3aed,#06b6d4)" : "linear-gradient(90deg,#06b6d4,#7c3aed)",
      color: "#051025",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>PhD Research Portal</h1>
        <p style={styles.subtitle}>Sign in to access your dashboard and research tools</p>

        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@university.edu"
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
              style={styles.input}
            />
          </div>

          <button
            type="submit"
            style={styles.button}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
