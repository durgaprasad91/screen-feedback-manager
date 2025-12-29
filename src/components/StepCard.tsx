import { StepCardProps } from "@/types/flow";

const StepCard = ({ step, active, onClick }: StepCardProps) => {
  return (
    <div
      onClick={onClick}
      style={{
        padding: "16px",
        border: active ? "2px solid #6366f1" : "1px solid #e5e7eb",
        marginBottom: "12px",
        cursor: "pointer",
        background: active
          ? "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)"
          : "#ffffff",
        borderRadius: "12px",
        color: active ? "#fff" : "#000",
        transition: "all 0.3s ease",
        boxShadow: active
          ? "0 10px 25px rgba(99, 102, 241, 0.3)"
          : "0 2px 8px rgba(0, 0, 0, 0.06)",
        fontWeight: active ? "600" : "500",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "20px" }}>{step.icon}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: "600" }}>{step.title}</div>
          <div
            style={{
              fontSize: "12px",
              opacity: active ? 0.9 : 0.6,
              marginTop: "2px",
            }}
          >
            {step.description}
          </div>
        </div>
      </div>
      {step.issues.length > 0 && (
        <div
          style={{
            marginTop: "8px",
            padding: "6px 10px",
            background: active ? "rgba(255, 255, 255, 0.2)" : "#fef3c7",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: "600",
            color: active ? "#fff" : "#d97706",
          }}
        >
          ⚠ {step.issues.length} issue{step.issues.length !== 1 ? "s" : ""}
        </div>
      )}
    </div>
  );
};

export default StepCard;
