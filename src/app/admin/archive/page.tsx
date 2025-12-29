
"use client";
import React from "react";
import { useFeedback } from "@/context/FeedbackContext";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { AdminAuthGuard } from "@/components/AdminAuthGuard";

function ArchivePageContent() {
  const { deletedFeedback, screens, removeDeletedFeedback } = useFeedback();
  const { logout } = useAdminAuth();

  // Remove duplicates by id, keep most recent
  const uniqueDeleted = Array.from(
    new Map([...deletedFeedback].reverse().map(f => [f.id, f])).values()
  );

  // Mark all deleted feedback as seen when visiting this page
  React.useEffect(() => {
    if (typeof window !== "undefined" && uniqueDeleted.length > 0) {
      const ids = uniqueDeleted.map(f => f.id);
      const seen = JSON.parse(localStorage.getItem("flowfix_seen_deleted") || "[]");
      const merged = Array.from(new Set([...seen, ...ids]));
      localStorage.setItem("flowfix_seen_deleted", JSON.stringify(merged));
    }
  }, [uniqueDeleted]);

  const getScreenName = (screenId: string) => {
    return screens.find((s) => s.id === screenId)?.name || "Unknown Screen";
  };

  const typeIcons = {
    confusing: "😕",
    too_many_steps: "😤",
    slow: "🐌",
    missing_feature: "💡",
    other: "🤔",
  };

  const typeLabels = {
    confusing: "Confusing",
    too_many_steps: "Too Many Steps",
    slow: "Slow",
    missing_feature: "Missing Feature",
    other: "Other",
  };

  const priorityColors = {
    low: "bg-blue-100 text-blue-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              🗂️ Deleted Feedback Archive
            </h1>
            <p className="text-sm text-gray-600 mt-1">View all deleted feedback with reasons</p>
          </div>
          <div className="flex gap-3">
            <a
              href="/admin"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
            >
              ← Back to Dashboard
            </a>
            <button
              onClick={logout}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {uniqueDeleted.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-600 text-lg font-medium">No deleted feedback yet</p>
            <p className="text-gray-500 mt-2">
              When users delete their feedback, it will appear here with their deletion reasons
            </p>
          </div>
        ) : (
          <div>
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Total Deleted</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{uniqueDeleted.length}</p>
                  </div>
                  <div className="text-4xl">🗑️</div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">High Priority Deleted</p>
                    <p className="text-3xl font-bold text-red-600 mt-2">
                      {uniqueDeleted.filter((f) => f.priority === "high").length}
                    </p>
                  </div>
                  <div className="text-4xl">⚠️</div>
                </div>
              </div>
            </div>

            {/* Deleted Feedback List */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-gradient-to-r from-red-600 to-orange-600 px-6 py-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-white">Deleted Feedback Details</h2>
                  <p className="text-red-100 text-sm mt-1">
                    These items were deleted by users. Review reasons to understand user needs.
                  </p>
                </div>
                {/* Only one back arrow at the top */}
                <a href="/admin" className="text-white text-2xl hover:text-orange-200" title="Back to Admin Dashboard">←</a>
              </div>

              <div className="p-0 max-h-[60vh] overflow-y-auto space-y-4">
                {uniqueDeleted.map((item) => (
                  <div key={item.id} className="border border-red-200 rounded-lg bg-red-50 p-5 relative mx-4 my-4">
                    {/* Remove from Archive button */}
                    <button
                      onClick={() => removeDeletedFeedback(item.id)}
                      title="Remove from Archive"
                      className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-lg font-bold bg-white rounded-full w-8 h-8 flex items-center justify-center border border-red-200 shadow"
                    >
                      ×
                    </button>
                    {/* Main Feedback Card Info */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          {getScreenName(item.screenId)}
                        </p>
                        <span className="text-xs text-gray-600">
                          Deleted: {new Date(item.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      <div className="flex gap-2 flex-wrap justify-end">
                        <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded bg-indigo-100 text-indigo-800">
                          {typeIcons[item.type as keyof typeof typeIcons]} {typeLabels[item.type as keyof typeof typeLabels]}
                        </span>
                        <span
                          className={`inline-block px-3 py-1 text-xs font-medium rounded ${priorityColors[item.priority as keyof typeof priorityColors]}`}
                        >
                          {item.priority.charAt(0).toUpperCase() + item.priority.slice(1)}
                        </span>
                      </div>
                    </div>

                    {/* Original Feedback */}
                    <div className="bg-white p-4 rounded-lg mb-4 border border-red-200">
                      <p className="text-sm font-medium text-gray-700 mb-2">📝 Original Feedback:</p>
                      <p className="text-gray-700 text-sm">{item.text}</p>
                      {item.featureSuggestion && (
                        <div className="mt-3 pt-3 border-t border-red-200">
                          <p className="text-xs font-medium text-amber-700 mb-1">✨ Feature Suggestion:</p>
                          <p className="text-sm text-amber-900">{item.featureSuggestion}</p>
                        </div>
                      )}
                    </div>

                    {/* Deletion Reason */}
                    {item.deleteReason && (
                      <div className="bg-red-100 border border-red-300 rounded-lg p-4">
                        <p className="text-xs font-semibold text-red-800 mb-2">❌ Reason for Deletion:</p>
                        <p className="text-sm text-red-900 italic">"{item.deleteReason}"</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-8 text-center">
              💡 Tip: Review deletion reasons to understand user pain points. If multiple users delete the same type of feedback,
              it may indicate a significant issue to address.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ArchivePage() {
  return (
    <AdminAuthGuard>
      <ArchivePageContent />
    </AdminAuthGuard>
  );
}
