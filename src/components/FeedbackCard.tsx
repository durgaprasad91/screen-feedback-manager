import { useMemo } from "react";
import { FeedbackCardProps, FeedbackStatus } from "@/types/flow";

export function FeedbackCard({ feedback, screenName, onStatusChange, isAdminView }: FeedbackCardProps) {
  const priorityColors = {
    low: "bg-blue-100 text-blue-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  };

  const typeLabels = {
    confusing: "Confusing",
    too_many_steps: "Too Many Steps",
    slow: "Slow",
    missing_feature: "Missing Feature",
    other: "Other",
  };

  const typeIcons = {
    confusing: "😕",
    too_many_steps: "😤",
    slow: "🐌",
    missing_feature: "💡",
    other: "🤔",
  };

  const statusLabels = {
    pending: "Pending Review",
    in_review: "In Review",
    addressed: "Addressed",
  };

  const statusColors = {
    pending: "bg-gray-100 text-gray-800 border border-gray-300",
    in_review: "bg-blue-100 text-blue-800 border border-blue-300",
    addressed: "bg-green-100 text-green-800 border border-green-300",
  };

  // Memoize date to avoid hydration issues
  const formattedDate = useMemo(() => {
    return new Date(feedback.createdAt).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }, [feedback.createdAt]);

  const status = feedback.status || "pending";

  return (
    <div className="p-4 border border-gray-200 rounded-lg bg-white hover:shadow-md transition">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-sm font-medium text-gray-700">{screenName}</p>
          <span className="text-xs text-gray-500">{formattedDate}</span>
        </div>
        <div className="flex gap-2 flex-wrap justify-end">
          <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded bg-indigo-100 text-indigo-800">
            {typeIcons[feedback.type]} {typeLabels[feedback.type]}
          </span>
          <span className={`inline-block px-3 py-1 text-xs font-medium rounded ${priorityColors[feedback.priority]}`}>
            {feedback.priority.charAt(0).toUpperCase() + feedback.priority.slice(1)}
          </span>
          <span className={`inline-block px-3 py-1 text-xs font-medium rounded ${statusColors[status]}`}>
            {statusLabels[status]}
          </span>
        </div>
      </div>
      <p className="text-gray-700 text-sm mb-3">{feedback.text}</p>
      {feedback.screenshot && (
        <div className="mb-3">
          <p className="text-xs font-medium text-gray-600 mb-1">📸 Screenshot:</p>
          <div className="bg-gray-50 p-2 rounded border border-gray-200">
            <img 
              src={feedback.screenshot} 
              alt="Screenshot" 
              className="max-h-64 w-auto rounded border border-gray-300 shadow-sm" 
              onError={(e) => {
                // Fallback if image fails to load
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  parent.innerHTML = '<p class="text-xs text-red-600">Failed to load image</p>';
                }
              }}
            />
          </div>
        </div>
      )}
      {feedback.screenUrl && (
        <div className="mb-3">
          <p className="text-xs font-medium text-gray-600 mb-1">🔗 Page URL:</p>
          <div className="bg-blue-50 p-2 rounded border border-blue-200">
            <a 
              href={feedback.screenUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-sm text-blue-600 hover:text-blue-800 underline break-all font-medium"
            >
              {feedback.screenUrl}
            </a>
          </div>
        </div>
      )}
      {feedback.featureSuggestion && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs font-medium text-gray-600 mb-1">✨ Feature Suggestion:</p>
          <p className="text-sm text-gray-700">{feedback.featureSuggestion}</p>
        </div>
      )}
      {isAdminView && onStatusChange && (
        <div className="mt-4 pt-3 border-t border-gray-200">
          <p className="text-xs font-medium text-gray-600 mb-2">Update Status:</p>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => onStatusChange(feedback.id, "in_review")}
              className={`px-3 py-1 text-xs font-medium rounded transition ${
                status === "in_review"
                  ? "bg-blue-500 text-white"
                  : "bg-blue-100 text-blue-700 hover:bg-blue-200"
              }`}
            >
              Working on it
            </button>
            <button
              onClick={() => onStatusChange(feedback.id, "addressed")}
              className={`px-3 py-1 text-xs font-medium rounded transition ${
                status === "addressed"
                  ? "bg-green-500 text-white"
                  : "bg-green-100 text-green-700 hover:bg-green-200"
              }`}
            >
              Addressed
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
