import React from "react";
import "../styles/ResultPage.css";

function ResultPage({ data, onBack }) {
  if (!data) return null;

  const getSeverityClass = (level) => {
    return level.toLowerCase().replace(" ", "-");
  };

  const getStatusIcon = (level) => {
    switch (level) {
      case "Low":
        return "✅";
      case "Medium":
        return "⚠️";
      case "High":
        return "🚨";
      default:
        return "❓";
    }
  };

  return (
    <div className="result-container">
      {/* Animated Background */}
      <div className="animated-background">
        <div className="water-wave water-wave-1"></div>
        <div className="water-wave water-wave-2"></div>
        <div className="water-wave water-wave-3"></div>
      </div>

      {/* Content */}
      <div className="result-content">
        <button className="back-button" onClick={onBack}>
          ← Back to Dashboard
        </button>

        <div className="result-header">
          <h1>Analysis Results</h1>
          <p>Real-time Sewage Monitoring Report</p>
        </div>

        {/* Main Status Card */}
        <div className={`status-card ${getSeverityClass(data.sewage_level)}`}>
          <div className="status-icon">
            {getStatusIcon(data.sewage_level)}
          </div>
          <h2>Sewage Level</h2>
          <p className="status-value">{data.sewage_level}</p>
        </div>

        {/* Results Grid */}
        <div className="results-grid">
          {/* Blockage Status */}
          <div className="result-box blockage">
            <h3>🔍 Blockage Detection</h3>
            <div className="result-value">
              {data.blockage === "Yes" ? "⛔ Detected" : "✅ Clear"}
            </div>
            <p className="result-label">Status</p>
          </div>

          {/* Blockage Type */}
          <div className="result-box blockage-type">
            <h3>📊 Blockage Type</h3>
            <div className="result-value">{data.blockage_type}</div>
            <p className="result-label">Classification</p>
          </div>

          {/* Maintenance */}
          <div className="result-box maintenance">
            <h3>🔧 Maintenance Suggestion</h3>
            <div className="result-value maintenance-text">
              {data.maintenance}
            </div>
            <p className="result-label">Recommended Action</p>
          </div>
        </div>

        {/* Detailed Info */}
        <div className="detailed-info">
          <h3>📋 Detailed Analysis</h3>
          <div className="info-table">
            <div className="info-row">
              <span className="info-label">Sewage Level:</span>
              <span className="info-value">{data.sewage_level}</span>
              <span className="info-description">
                {data.sewage_level === "Low" && "System operating normally with optimal water quality"}
                {data.sewage_level === "Medium" && "Moderate contamination detected, requires monitoring"}
                {data.sewage_level === "High" && "Critical contamination levels, immediate attention required"}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Blockage Detected:</span>
              <span className="info-value">{data.blockage}</span>
              <span className="info-description">
                {data.blockage === "Yes" && "Physical obstruction detected in sewage system"}
                {data.blockage === "No" && "No blockages detected, system flow is clear"}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Blockage Type:</span>
              <span className="info-value">{data.blockage_type}</span>
              <span className="info-description">
                {data.blockage_type === "Organic Waste" && "Decomposable materials causing buildup"}
                {data.blockage_type === "Chemical Sludge" && "Chemical residues forming solid deposits"}
                {data.blockage_type === "Plastic/Debris" && "Non-biodegradable waste accumulation"}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Maintenance Required:</span>
              <span className="info-value">{data.maintenance}</span>
              <span className="info-description">
                {data.maintenance === "Immediate cleaning required" && "Urgent intervention needed to prevent system failure"}
                {data.maintenance === "Monitor and schedule maintenance" && "Regular check-ups recommended to maintain system health"}
                {data.maintenance === "No action required" && "System is functioning optimally"}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button className="back-button primary" onClick={onBack}>
            ← New Analysis
          </button>
          <button className="export-button" onClick={() => window.print()}>
            📥 Download Report
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResultPage;
