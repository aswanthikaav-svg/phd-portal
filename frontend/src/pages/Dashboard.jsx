import React from "react";

export default function Dashboard() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <div
        style={{
          width: "250px",
          background: "#1e293b",
          color: "white",
          padding: "20px",
        }}
      >
        <h2>PhD Portal</h2>

        <hr />

        <p>🏠 Dashboard</p>
        <p>📄 Admission</p>
        <p>👥 DAC</p>
        <p>🎓 Viva</p>
        <p>📚 Colloquium</p>
        <p>📝 Synopsis</p>
        <p>🏆 Thesis Defense</p>
      </div>

      <div style={{ flex: 1, padding: "20px" }}>
        <h1>Dashboard</h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          <div style={{ border: "1px solid #ddd", padding: "20px" }}>
            <h3>Admission</h3>
            <p>Pending Applications</p>
          </div>

          <div style={{ border: "1px solid #ddd", padding: "20px" }}>
            <h3>DAC</h3>
            <p>Scheduled Meetings</p>
          </div>

          <div style={{ border: "1px solid #ddd", padding: "20px" }}>
            <h3>Viva</h3>
            <p>Upcoming Viva</p>
          </div>
        </div>
      </div>
    </div>
  );
}
