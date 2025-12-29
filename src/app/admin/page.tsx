"use client";

import { useState } from "react";
import { useFeedback } from "@/context/FeedbackContext";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { FeedbackCard } from "@/components/FeedbackCard";
import { AdminAuthGuard } from "@/components/AdminAuthGuard";

function AdminPageContent() {
      // Helper: ScrollArea wrapper
      const ScrollArea = ({ children }: { children: React.ReactNode }) => (
        <div style={{ maxHeight: '60vh', overflowY: 'auto' }} className="custom-scrollbar">
          {children}
        </div>
      );
    const [feedbackTab, setFeedbackTab] = useState<'listed' | 'unlisted'>('listed');
  const { screens, feedback, deletedFeedback, deleteScreen, addScreen, updateFeedbackStatus, editScreen } = useFeedback();
  // Notification badge for unseen deleted feedback in archive
  // Remove duplicates by id (same as archive page does) to get accurate count
  const uniqueDeletedFeedback = Array.from(
    new Map([...deletedFeedback].reverse().map(f => [f.id, f])).values()
  );
  const unseenArchiveCount = typeof window !== "undefined"
    ? uniqueDeletedFeedback.filter(df => !JSON.parse(localStorage.getItem("flowfix_seen_deleted") || "[]").includes(df.id)).length
    : 0;
  const { logout } = useAdminAuth();
  const [selectedScreenId, setSelectedScreenId] = useState<string | null>(
    screens.length > 0 ? screens[0].id : null
  );
  const [showAddScreenForm, setShowAddScreenForm] = useState(false);
  const [newScreenName, setNewScreenName] = useState("");
  const [newScreenDescription, setNewScreenDescription] = useState("");
  const [editingScreenId, setEditingScreenId] = useState<string | null>(null);
  const [editScreenName, setEditScreenName] = useState("");
  const [editScreenDescription, setEditScreenDescription] = useState("");

  const selectedScreen = screens.find((s) => s.id === selectedScreenId);
  const screenFeedback = selectedScreenId
    ? feedback.filter((f) => f.screenId === selectedScreenId)
    : [];

  // Find feedback for unlisted screens (screenId starts with 'Other: ')
  const unlistedFeedback = feedback.filter(f => f.screenId.startsWith('Other:'));
  
  // Get seen unlisted feedback IDs from localStorage
  const seenUnlistedIds = typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("flowfix_seen_unlisted") || "[]")
    : [];
  
  // Filter unlisted feedback to only show unseen ones for notification
  const unseenUnlistedFeedback = unlistedFeedback.filter(f => !seenUnlistedIds.includes(f.id));
  const unseenUnlistedCount = unseenUnlistedFeedback.length;

  const feedbackCountByScreen = (screenId: string) =>
    feedback.filter((f) => f.screenId === screenId && !deletedFeedback.some(df => df.id === f.id)).length;

  const totalFeedback = feedback.filter(f => !deletedFeedback.some(df => df.id === f.id)).length;
  const highPriorityCount = feedback.filter((f) => f.priority === "high").length;
  const mediumPriorityCount = feedback.filter((f) => f.priority === "medium").length;
  const lowPriorityCount = feedback.filter((f) => f.priority === "low").length;

  const handleAddScreen = (e: React.FormEvent) => {
    e.preventDefault();
    if (newScreenName.trim()) {
      addScreen(newScreenName, newScreenDescription);
      setNewScreenName("");
      setNewScreenDescription("");
      setShowAddScreenForm(false);
    }
  };

  const handleEditScreen = (screen: typeof screens[0]) => {
    setEditingScreenId(screen.id);
    setEditScreenName(screen.name);
    setEditScreenDescription(screen.description);
  };

  const handleEditScreenSave = (id: string) => {
    editScreen(id, editScreenName, editScreenDescription);
    setEditingScreenId(null);
    setEditScreenName("");
    setEditScreenDescription("");
  };

  const handleEditScreenCancel = () => {
    setEditingScreenId(null);
    setEditScreenName("");
    setEditScreenDescription("");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-white border border-slate-200 rounded-xl shadow-lg flex flex-col py-6 px-4 md:py-8 md:px-6 mt-4 md:mt-8 md:ml-2 mb-4 md:mb-0" style={{ position: 'relative' }}>
        <div className="mb-8">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">📊 Admin Dashboard</h1>
          <p className="text-sm text-gray-600 mt-1">Review feedback from users</p>
        </div>
        <nav className="flex-1">
          <div className="mb-6">
            <a href="/admin/archive" className="flex items-center gap-2 px-3 py-2 rounded-lg bg-orange-50 text-orange-700 hover:bg-orange-100 font-medium relative">
              🗂️ Archive
              {unseenArchiveCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5 animate-pulse" title="Deleted feedback">{unseenArchiveCount}</span>
              )}
            </a>
          </div>
          <div className="mb-8">
            <button onClick={logout} className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium">Logout</button>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">📱 Screens</h2>
            <div className="space-y-2 custom-scrollbar" style={{ maxHeight: '40vh', overflowY: 'auto', paddingBottom: 0, marginBottom: 0 }}>
              {screens.map((screen) => (
                <div key={screen.id} className="group relative flex items-center gap-2 w-full">
                  <>
                    <button
                      onClick={() => setSelectedScreenId(screen.id)}
                      className={`flex-1 text-left p-3 rounded-lg transition flex items-center justify-between gap-2 ${selectedScreenId === screen.id ? "bg-indigo-100 border-2 border-indigo-500 shadow-md" : "bg-gray-50 border border-gray-200 hover:bg-gray-100"}`}
                    >
                      <div className="flex-1">
                        <p className={`font-semibold text-sm ${selectedScreenId === screen.id ? "text-indigo-700" : "text-gray-900"}`}>{screen.name}</p>
                        <p className="text-xs text-gray-600 mt-1">{screen.description}</p>
                      </div>
                      <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded">{feedbackCountByScreen(screen.id)} feedback</span>
                    </button>
                    <div className="flex flex-col gap-1 items-center ml-1">
                      <button
                        type="button"
                        onClick={() => handleEditScreen(screen)}
                        className="text-indigo-500 hover:text-indigo-700 p-1"
                        title="Edit Screen"
                      >
                        ✏️
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteScreen(screen.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                        title="Delete Screen"
                      >
                        🗑️
                      </button>
                    </div>
                  </>
                </div>
              ))}
            </div>
            {/* Edit Screen Modal */}
            {editingScreenId && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border-l-8 border-indigo-500">
                  <form onSubmit={e => { e.preventDefault(); handleEditScreenSave(editingScreenId); }}>
                    <h3 className="font-semibold text-indigo-900 mb-3 text-lg">✏️ Edit Screen</h3>
                    <input
                      type="text"
                      value={editScreenName}
                      onChange={e => setEditScreenName(e.target.value)}
                      className="w-full p-2 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3 text-sm"
                      autoFocus
                    />
                    <textarea
                      value={editScreenDescription}
                      onChange={e => setEditScreenDescription(e.target.value)}
                      className="w-full p-2 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3 text-sm"
                      rows={2}
                    />
                    <div className="flex gap-2 mt-4">
                      <button type="submit" className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-xs font-medium">Save</button>
                      <button type="button" onClick={handleEditScreenCancel} className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-xs font-medium">Cancel</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
            <div className="mt-4">
              <button onClick={() => setShowAddScreenForm(true)} className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-medium">➕ Add Screen</button>
            </div>
            {/* Add Screen Modal */}
            {showAddScreenForm && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border-l-8 border-indigo-500">
                  <form onSubmit={handleAddScreen}>
                    <h3 className="font-semibold text-indigo-900 mb-3 text-lg">➕ Create New Screen</h3>
                    <input type="text" placeholder="Screen name (e.g., Checkout)" value={newScreenName} onChange={(e) => setNewScreenName(e.target.value)} className="w-full p-2 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3 text-sm" />
                    <textarea placeholder="Description (e.g., Payment processing screen)" value={newScreenDescription} onChange={(e) => setNewScreenDescription(e.target.value)} className="w-full p-2 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3 text-sm" rows={2} />
                    <div className="flex gap-2 mt-4">
                      <button type="submit" className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-xs font-medium">Create</button>
                      <button type="button" onClick={() => { setShowAddScreenForm(false); setNewScreenName(""); setNewScreenDescription(""); }} className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-xs font-medium">Cancel</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </nav>
      </aside>
      {/* Main Content */}
      <main className="flex-1 px-4 py-4 md:px-8 md:py-10">
        {/* Stats */}
        <div className="flex flex-col gap-4 mb-8 md:grid md:grid-cols-3 md:gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col items-center justify-center min-h-[120px] w-full">
            <div className="text-2xl md:text-3xl mb-1">🖥️</div>
            <p className="text-gray-600 text-xs md:text-sm font-medium">Total Screens</p>
            <p className="text-xl md:text-2xl font-bold text-gray-900 mt-1">{screens.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col items-center justify-center min-h-[120px] w-full">
            <div className="text-2xl md:text-3xl mb-1">💬</div>
            <p className="text-gray-600 text-xs md:text-sm font-medium">Total Feedback</p>
            <p className="text-xl md:text-2xl font-bold text-gray-900 mt-1">{totalFeedback}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 md:p-6 flex flex-col items-center justify-center min-h-[120px] w-full">
            <p className="text-gray-600 text-xs md:text-sm font-medium mb-3">Priority Distribution</p>
            <div className="flex flex-col md:flex-row gap-4 items-center justify-center w-full">
              {/* High Priority Circle */}
              <div className="flex flex-col items-center flex-1 min-w-[80px]">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center shadow-md border-4 border-red-500">
                  <p className="text-lg font-bold text-red-600">{highPriorityCount}</p>
                </div>
                <div className="mt-1 text-center">
                  <p className="font-semibold text-xs text-gray-900">High</p>
                  <p className="text-[10px] text-gray-600">Urgent</p>
                </div>
              </div>
              {/* Medium Priority Circle */}
              <div className="flex flex-col items-center flex-1 min-w-[80px]">
                <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center shadow-md border-4 border-yellow-500">
                  <p className="text-lg font-bold text-yellow-600">{mediumPriorityCount}</p>
                </div>
                <div className="mt-1 text-center">
                  <p className="font-semibold text-xs text-gray-900">Medium</p>
                  <p className="text-[10px] text-gray-600">Important</p>
                </div>
              </div>
              {/* Low Priority Circle */}
              <div className="flex flex-col items-center flex-1 min-w-[80px]">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shadow-md border-4 border-blue-500">
                  <p className="text-lg font-bold text-blue-600">{lowPriorityCount}</p>
                </div>
                <div className="mt-1 text-center">
                  <p className="font-semibold text-xs text-gray-900">Low</p>
                  <p className="text-[10px] text-gray-600">General</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Tabbed Feedback Panel with Scrollable Feedback Lists */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-8">
          <div className="flex border-b border-slate-200">
            <button
              className={`flex-1 px-6 py-3 text-lg font-semibold transition border-b-2 ${feedbackTab === 'listed' ? 'border-indigo-600 text-indigo-700 bg-indigo-50' : 'border-transparent text-gray-600 bg-white hover:bg-slate-50'}`}
              onClick={() => setFeedbackTab('listed')}
            >
              Listed Screens
            </button>
            <button
              className={`flex-1 px-6 py-3 text-lg font-semibold transition border-b-2 ${feedbackTab === 'unlisted' ? 'border-yellow-500 text-yellow-700 bg-yellow-50' : 'border-transparent text-gray-600 bg-white hover:bg-slate-50'}`}
              onClick={() => {
                setFeedbackTab('unlisted');
                // Mark all unlisted feedback as seen when admin views the tab
                if (typeof window !== "undefined" && unlistedFeedback.length > 0) {
                  const ids = unlistedFeedback.map(f => f.id);
                  const seen = JSON.parse(localStorage.getItem("flowfix_seen_unlisted") || "[]");
                  const merged = Array.from(new Set([...seen, ...ids]));
                  localStorage.setItem("flowfix_seen_unlisted", JSON.stringify(merged));
                }
              }}
            >
              Unlisted Screens
              {unseenUnlistedCount > 0 && (
                <span className="ml-2 px-2 py-0.5 text-xs font-bold bg-yellow-400 text-white rounded-full align-top">{unseenUnlistedCount}</span>
              )}
            </button>
          </div>
          <div className="p-6">
            {feedbackTab === 'listed' ? (
              selectedScreen ? (
                <>
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4 rounded-xl mb-6">
                    <h2 className="text-xl font-semibold text-white">{selectedScreen.name}</h2>
                    <p className="text-purple-100 text-sm mt-1">{selectedScreen.description}</p>
                  </div>
                  {screenFeedback.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="text-6xl mb-4">😊</div>
                      <p className="text-gray-600 font-medium">No feedback yet</p>
                      <p className="text-gray-500 text-sm mt-2">Feedback will appear here when users submit it for this screen</p>
                    </div>
                  ) : (
                    <ScrollArea>
                      <div className="space-y-4">
                        {screenFeedback.map((fb) => (
                          <FeedbackCard
                            key={fb.id}
                            feedback={fb}
                            screenName={selectedScreen.name}
                            isAdminView={true}
                            onStatusChange={updateFeedbackStatus}
                          />
                        ))}
                      </div>
                    </ScrollArea>
                  )}
                </>
              ) : (
                <div className="p-12 text-center">
                  <p className="text-gray-600 text-lg font-medium">👈 Select a screen to view feedback</p>
                </div>
              )
            ) : (
              unlistedFeedback.length > 0 ? (
                <>
                  <div className="bg-gradient-to-r from-yellow-500 to-yellow-300 px-6 py-4 rounded-xl mb-6">
                    <h2 className="text-xl font-semibold text-white">Unlisted Screens Feedback</h2>
                    <p className="text-yellow-100 text-sm mt-1">Feedback submitted for screens/pages not in your list. See user-provided details, screenshots, and URLs.</p>
                  </div>
                  <ScrollArea>
                    <div className="space-y-4">
                      {unlistedFeedback.map((fb) => (
                        <FeedbackCard
                          key={fb.id}
                          feedback={fb}
                          screenName={fb.screenId}
                          isAdminView={true}
                          onStatusChange={updateFeedbackStatus}
                        />
                      ))}
                    </div>
                  </ScrollArea>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🎉</div>
                  <p className="text-gray-600 font-medium">No unlisted screens feedback yet</p>
                  <p className="text-gray-500 text-sm mt-2">When users submit feedback for screens not in your list, it will appear here.</p>
                </div>
              )
            )}
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-8 text-center">💡 All data is stored locally in your browser. Create screens and review feedback. Users can see your status updates on their feedback.</p>
      </main>
    </div>
  );
}

export default function AdminPage() {
  return (
    <AdminAuthGuard>
      <AdminPageContent />
    </AdminAuthGuard>
  );
}
