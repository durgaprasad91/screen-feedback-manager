
"use client";

import { useFeedback } from "@/context/FeedbackContext";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Skeleton, ListSkeleton } from "@/components/Skeleton";
import { ScrollArea } from "@/components/ScrollArea";


export default function MyFeedbackPage() {
  const { feedback, screens, deleteFeedback, deletedFeedback, markAllUpdatesSeen, unseenUpdates } = useFeedback();
  const hasStatusUpdate = unseenUpdates && unseenUpdates.length > 0;
  const [deleteModalOpen, setDeleteModalOpen] = useState<string | null>(null);
  const [deleteReason, setDeleteReason] = useState("");
  const [loading, setLoading] = useState(true);

  // Only show feedback not deleted and not initial demo/sample
  const visibleFeedback = feedback.filter(f => !deletedFeedback.some(df => df.id === f.id) && !/^f\d+$/.test(f.id));

  useEffect(() => {
    // Mark all status updates as seen when visiting this page
    markAllUpdatesSeen();
  }, [markAllUpdatesSeen]);

  // Simulate loading for skeleton
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const getScreenName = (screenId: string) => {
    return screens.find((s) => s.id === screenId)?.name || "Unknown Screen";
  };

  const handleDeleteConfirm = (feedbackId: string) => {
    if (deleteReason.trim()) {
      deleteFeedback(feedbackId, deleteReason);
      setDeleteModalOpen(null);
      setDeleteReason("");
    }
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

  const statusLabels = {
    pending: "Pending Review",
    in_review: "Working on it",
    addressed: "Addressed",
  };

  const statusColors = {
    pending: "bg-gray-100 text-gray-800 border border-gray-300",
    in_review: "bg-blue-100 text-blue-800 border border-blue-300",
    addressed: "bg-green-100 text-green-800 border border-green-300",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8 flex items-center gap-2">
          <Link href="/feedback" className="text-indigo-600 text-2xl hover:text-indigo-800 mr-2" title="Back to Feedback">←</Link>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              My Feedback
            </h1>
            <span className="inline-block ml-1 px-2 py-0.5 text-xs font-bold bg-indigo-600 text-white rounded-full align-top">
              {visibleFeedback.length}
            </span>
            {hasStatusUpdate && (
              <span className="ml-2 px-2 py-0.5 text-xs font-bold bg-green-500 text-white rounded-full animate-pulse" title="Some feedback was updated by admin">
                • Updated
              </span>
            )}
          </div>
        </div>

        {/* Feedback List */}
        <div className="w-full">
          {loading ? (
            <ListSkeleton count={3} className="max-h-[60vh] overflow-y-auto" />
          ) : (
            <div className="w-full">
              <ScrollArea className="space-y-4" maxHeight="60vh">
                {visibleFeedback.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">
                      No feedback submitted yet.
                    </p>
                    <p className="text-gray-400 mt-2">
                      <Link href="/feedback" className="text-indigo-600 hover:text-indigo-700 font-medium">
                        Submit your first feedback →
                      </Link>
                    </p>
                  </div>
                ) : (
                  visibleFeedback.map((item) => {
                    const status = item.status || "pending";
                    return (
                      <div
                        key={item.id}
                        className="p-6 bg-white border border-gray-200 rounded-lg hover:shadow-lg transition"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <p className="text-sm font-medium text-gray-700">
                              {getScreenName(item.screenId)}
                            </p>
                            <span className="text-xs text-gray-500">
                              {new Date(item.createdAt).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })}
                            </span>
                          </div>
                          <div className="flex gap-2 flex-wrap justify-end">
                            <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded bg-indigo-100 text-indigo-800">
                              {typeIcons[item.type]} {typeLabels[item.type]}
                            </span>
                            <span
                              className={`inline-block px-3 py-1 text-xs font-medium rounded ${priorityColors[item.priority]}`}
                            >
                              {item.priority.charAt(0).toUpperCase() +
                                item.priority.slice(1)}
                            </span>
                            <span
                              className={`inline-block px-3 py-1 text-xs font-medium rounded ${statusColors[status]}`}
                            >
                              {statusLabels[status as keyof typeof statusLabels]}
                            </span>
                          </div>
                        </div>

                        <p className="text-gray-700 text-sm mb-4">{item.text}</p>
                        {item.screenUrl && (
                          <div className="mb-2">
                            <a href={item.screenUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 underline break-all">
                              🔗 {item.screenUrl}
                            </a>
                          </div>
                        )}
                        {item.screenshot && (
                          <div className="mb-2">
                            <img src={item.screenshot} alt="Screenshot" className="max-h-32 rounded border" />
                          </div>
                        )}

                        {item.featureSuggestion && (
                          <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded">
                            <p className="text-xs font-medium text-amber-700 mb-1">
                              ✨ Feature Suggestion
                            </p>
                            <p className="text-sm text-amber-900">{item.featureSuggestion}</p>
                          </div>
                        )}

                        {item.deleteReason && (
                          <div className="mb-4 p-3 bg-gray-100 border border-gray-300 rounded">
                            <p className="text-xs font-medium text-gray-600 mb-1">
                              🗑️ Deletion Reason
                            </p>
                            <p className="text-sm text-gray-700">{item.deleteReason}</p>
                          </div>
                        )}

                        <button
                          onClick={() => setDeleteModalOpen(item.id)}
                          className="text-red-600 hover:text-red-700 text-sm font-medium"
                        >
                          Delete Feedback
                        </button>
                      </div>
                    );
                  })
                )}
              </ScrollArea>
            </div>
          )}
        </div>
      </div>

      {/* Delete Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Delete Feedback?
            </h2>
            <p className="text-gray-600 mb-4">
              Please tell us why you're removing this feedback. This helps our admin team understand user needs better.
            </p>

            <textarea
              value={deleteReason}
              onChange={(e) => setDeleteReason(e.target.value)}
              placeholder="E.g., Submitted by mistake, duplicate, no longer relevant..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-4"
              rows={4}
            />

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setDeleteModalOpen(null);
                  setDeleteReason("");
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteConfirm(deleteModalOpen)}
                disabled={!deleteReason.trim()}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
