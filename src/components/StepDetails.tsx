const issues = [
  ["too_many_clicks", "Too many clicks", "⚡"],
  ["confusing_text", "Confusing text", "💬"],
  ["slow_step", "Slow step", "🐢"],
  ["not_mobile_friendly", "Not mobile friendly", "📱"],
  ["poor_accessibility", "Poor accessibility", "♿"],
  ["error_handling", "Error handling"],
] as const;


import { StepDetailsProps } from "@/types/flow";

const StepDetails = ({ step, onUpdate }: StepDetailsProps) => {

  if (!step) {
    return (
      <div
        style={{
          padding: "40px 20px",
          textAlign: "center",
          color: "#9ca3af",
          fontSize: "16px",
        }}
      >
        👉 Select a step to view details
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "24px",
        background: "#ffffff",
        borderRadius: "16px",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)",
      }}
    >
      <div style={{ marginBottom: "24px" }}>
        <div
          style={{
            fontSize: "28px",
            marginBottom: "8px",
          }}
        >
          {step.icon}
        </div>
        <h2 style={{ margin: "0 0 8px 0", fontSize: "24px", color: "#1f2937" }}>
          {step.title}
        </h2>
        <p
          style={{
            margin: "0",
            color: "#6b7280",
            fontSize: "14px",
          }}
        >
          {step.description}
        </p>
        {step.completionTime && (
          <div style={{ marginTop: "8px", fontSize: "12px", color: "#9ca3af" }}>
            ⏱ Expected time: {step.completionTime}
          </div>
        )}
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3
          style={{
            fontSize: "14px",
            fontWeight: "600",
            color: "#374151",
            marginBottom: "12px",
          }}
        >
          Identified Issues
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {issues.map(([v, l, icon]) => (
            <label
              key={v}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px",
                background: step.issues.includes(v) ? "#eef2ff" : "#f9fafb",
                borderRadius: "10px",
                cursor: "pointer",
                transition: "all 0.2s ease",
                border: step.issues.includes(v)
                  ? "1px solid #6366f1"
                  : "1px solid #e5e7eb",
              }}
            >
              <input
                type="checkbox"
                checked={step.issues.includes(v)}
                onChange={() => {
                  const next = step.issues.includes(v)
                    ? step.issues.filter((i: string) => i !== v)
                    : [...step.issues, v];
                  onUpdate({ ...step, issues: next });
                }}
                style={{
                  width: "18px",
                  height: "18px",
                  cursor: "pointer",
                  accentColor: "#6366f1",
                  marginRight: "10px",
                }}
              />
              <span style={{ fontSize: "16px", marginRight: "8px" }}>{icon}</span>
              <span style={{ color: "#374151", fontWeight: "500" }}>{l}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StepDetails;
