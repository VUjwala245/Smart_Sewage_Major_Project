import React, { useState } from "react";
import "../styles/DashboardPage.css";

function DashboardPage({ onResults }) {
  const [form, setForm] = useState({
    latitude: "",
    longitude: "",
    nitrogen: "",
    phosphorus: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value
    });
    setError("");
  };

  const handleSubmit = async () => {
    if (!form.latitude || !form.longitude || !form.nitrogen || !form.phosphorus) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("Failed to get prediction");
      }

      const data = await response.json();

      // Sound alert for high sewage level
      //if (data.sewage_level === "High") {
        //new Audio("https://www.soundjay.com/button/beep-07.wav").play();
      //}

      onResults(data);
    } catch (err) {
      setError("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Animated Background */}
      <div className="animated-background">
        <div className="water-wave water-wave-1"></div>
        <div className="water-wave water-wave-2"></div>
        <div className="water-wave water-wave-3"></div>
      </div>

      {/* Content */}
      <div className="dashboard-content">
        <div className="header">
          <h1>💧 Smart Sewage Monitoring System</h1>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Input Parameters</h2>
          </div>

          <div className="form-group">
            <label>Latitude</label>
            <input
              type="number"
              name="latitude"
              placeholder="e.g., 40.7128"
              value={form.latitude}
              onChange={handleChange}
              step="0.01"
            />
          </div>

          <div className="form-group">
            <label>Longitude</label>
            <input
              type="number"
              name="longitude"
              placeholder="e.g., -74.0060"
              value={form.longitude}
              onChange={handleChange}
              step="0.01"
            />
          </div>

          <div className="form-group">
            <label>Nitrogen (mg/L)</label>
            <input
              type="number"
              name="nitrogen"
              placeholder="e.g., 25.5"
              value={form.nitrogen}
              onChange={handleChange}
              step="0.1"
            />
          </div>

          <div className="form-group">
            <label>Phosphorus (mg/L)</label>
            <input
              type="number"
              name="phosphorus"
              placeholder="e.g., 8.3"
              value={form.phosphorus}
              onChange={handleChange}
              step="0.1"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button
            className="submit-button"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Analyzing..." : "🔍 Analyze Status"}
          </button>
        </div>

        <div className="info-section">
          <h3>About This System</h3>
          <p>
            This monitoring system uses machine learning to detect sewage levels,
            blockages, and predict maintenance requirements in real-time.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
