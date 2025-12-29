import { SuggestionsProps } from "@/types/flow";

const Suggestions = ({ step }: SuggestionsProps) => {
  const suggestionMap: Record<string, { title: string; description: string; icon: string }> = {
    too_many_clicks: {
      title: "Streamline Navigation",
      description: "Merge related steps or use progressive disclosure to reduce clicks",
      icon: "⚡",
    },
    confusing_text: {
      title: "Simplify Messaging",
      description: "Use clear, concise language and actionable CTAs",
      icon: "💬",
    },
    slow_step: {
      title: "Optimize Performance",
      description: "Reduce form fields, cache data, and optimize backend queries",
      icon: "🚀",
    },
    not_mobile_friendly: {
      title: "Mobile-First Design",
      description: "Implement responsive UI, larger touch targets, and simplified forms",
      icon: "📱",
    },
    poor_accessibility: {
      title: "Improve Accessibility",
      description: "Add ARIA labels, keyboard navigation, and proper contrast ratios",
      icon: "♿",
    },
    error_handling: {
      title: "Better Error Messages",
      description: "Provide clear, actionable error messages and validation feedback",
      icon: "🛡️",
    },
  };

  if (!step || !step.issues || step.issues.length === 0) {
    return (
      <div
        style={{
          padding: "24px",
          background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
          borderRadius: "16px",
          color: "white",
          textAlign: "center",
          boxShadow: "0 4px 15px rgba(16, 185, 129, 0.3)",
        }}
      >
        <div style={{ fontSize: "32px", marginBottom: "8px" }}>✨</div>
        <h3 style={{ margin: "0 0 8px 0" }}>All Good!</h3>
        <p style={{ margin: "0", opacity: 0.9, fontSize: "14px" }}>
          No UX issues detected for this step
        </p>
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
      <h3
        style={{
          margin: "0 0 16px 0",
          fontSize: "16px",
          fontWeight: "600",
          color: "#1f2937",
        }}
      >
        💡 Smart Suggestions
      </h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {step.issues.map((issue) => {
          const suggestion = suggestionMap[issue];
          if (!suggestion) return null;
          return (
            <div
              key={issue}
              style={{
                padding: "12px",
                background: "#f3f4f6",
                borderLeft: "4px solid #f59e0b",
                borderRadius: "8px",
              }}
            >
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#1f2937",
                  marginBottom: "4px",
                }}
              >
                {suggestion.icon} {suggestion.title}
              </div>
              <p
                style={{
                  margin: "0",
                  fontSize: "12px",
                  color: "#6b7280",
                  lineHeight: "1.4",
                }}
              >
                {suggestion.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Suggestions;
