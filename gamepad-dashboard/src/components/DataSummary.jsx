import React from "react";

export const DataSummary = ({ data }) => {
  if (!data || !Array.isArray(data)) {
    return <div>No data available</div>;
  }

  const stats = {
    total: data.length,
    platforms: {
      PC: data.filter((item) => item.PC === "Yes").length,
      "Xbox S": data.filter((item) => item["Xbox S"] === "Yes").length,
      PS5: data.filter((item) => item.PS5 === "Yes").length,
      "Nintendo Switch": data.filter(
        (item) => item["Nintendo Switch"] === "Yes"
      ).length,
      Android: data.filter((item) => item.Android === "Yes").length,
      iOs: data.filter((item) => item.iOs === "Yes").length,
    },
    features: {
      hallEffectJoystick: data.filter(
        (item) => item["Hall Effect Joystick"] === "Yes"
      ).length,
      hallEffectTrigger: data.filter(
        (item) => item["Hall Effect Trigger"] === "Yes"
      ).length,
      gyroscope: data.filter((item) => item.Gyroscope === "Yes").length,
    },
    layouts: [...new Set(data.map((item) => item.Layout).filter(Boolean))],
    avgPollingRate: Math.round(
      data.reduce(
        (sum, item) => sum + (item["Maximum Polling Rate [Hz]"] || 0),
        0
      ) / data.length
    ),
  };

  return (
    <div
      style={{
        background: "var(--surface-card)",
        padding: "1rem",
        borderRadius: "8px",
        margin: "1rem 0",
        border: "1px solid var(--border-light)",
      }}
    >
      <h3 style={{ color: "#ffffff", marginBottom: "1rem" }}>
        📊 Data Summary
      </h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1rem",
          fontSize: "0.9rem",
        }}
      >
        <div>
          <h4 style={{ color: "#ffffff" }}>Total Controllers</h4>
          <p
            style={{
              color: "#ffffff",
              fontSize: "1.5rem",
              fontWeight: "bold",
            }}
          >
            {stats.total}
          </p>
        </div>

        <div>
          <h4 style={{ color: "#ffffff" }}>Platform Compatibility</h4>
          {Object.entries(stats.platforms).map(([platform, count]) => (
            <div key={platform} style={{ color: "#ffffff" }}>
              {platform}: {count}
            </div>
          ))}
        </div>

        <div>
          <h4 style={{ color: "#ffffff" }}>Features</h4>
          <div style={{ color: "#ffffff" }}>
            Hall Effect Joystick: {stats.features.hallEffectJoystick}
          </div>
          <div style={{ color: "#ffffff" }}>
            Hall Effect Trigger: {stats.features.hallEffectTrigger}
          </div>
          <div style={{ color: "#ffffff" }}>
            Gyroscope: {stats.features.gyroscope}
          </div>
        </div>

        <div>
          <h4 style={{ color: "#ffffff" }}>Layouts</h4>
          <div style={{ color: "#ffffff" }}>{stats.layouts.join(", ")}</div>
        </div>

        <div>
          <h4 style={{ color: "#ffffff" }}>Average Polling Rate</h4>
          <p
            style={{
              color: "#ffffff",
              fontSize: "1.2rem",
              fontWeight: "bold",
            }}
          >
            {stats.avgPollingRate} Hz
          </p>
        </div>
      </div>
    </div>
  );
};
