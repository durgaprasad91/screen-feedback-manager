"use client";

import { useState, useRef } from "react";
import { useFeedback } from "@/context/FeedbackContext";
import { useRouter } from "next/navigation";
import { ScrollArea } from "@/components/ScrollArea";

export default function FeedbackPage() {
  const { screens, addFeedback } = useFeedback();
  const router = useRouter();
  const [selectedScreen, setSelectedScreen] = useState<string>("");
  const [otherScreenName, setOtherScreenName] = useState("");
  const [otherScreenUrl, setOtherScreenUrl] = useState("");
  const [screenshot, setScreenshot] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [feedbackType, setFeedbackType] = useState<string>("");
  const [priority, setPriority] = useState<string>("medium");
  const [feedbackText, setFeedbackText] = useState("");
  const [featureSuggestion, setFeatureSuggestion] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedScreen || !feedbackType || !feedbackText.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    // If 'Other / Not Listed' is selected, require otherScreenName and URL
    if (selectedScreen === "other" && (!otherScreenName.trim() || !otherScreenUrl.trim())) {
      alert("Please specify the screen name and URL.");
      return;
    }

    // Pass screenshot and screenUrl only for unlisted screens (Other / Not Listed)
    addFeedback(
      selectedScreen === "other" ? `Other: ${otherScreenName}` : selectedScreen,
      feedbackType as any,
      priority as any,
      feedbackText,
      featureSuggestion || undefined,
      selectedScreen === "other" ? (screenshot || undefined) : undefined,
      selectedScreen === "other" ? (otherScreenUrl || undefined) : undefined
    );

    setSubmitted(true);
    setTimeout(() => {
      router.push("/");
    }, 2000);
  };

  // Handle screenshot upload
  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshot(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center max-w-md w-full border-l-8 border-green-500">
          <div className="text-7xl mb-6 animate-bounce">✓</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Thank you!</h1>
          <p className="text-gray-600 mb-6 text-lg">
            Your feedback has been submitted successfully and will help us improve.
          </p>
          <p className="text-sm text-gray-500">
            ⏳ Redirecting you back in a moment...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="flex items-center mb-8">
          <a
            href="/"
            className="text-indigo-600 text-2xl hover:text-indigo-800 mr-3"
            title="Back to Home"
          >
            ←
          </a>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-0">
            💬 Share Your Feedback
          </h1>
        </div>
        <div className="text-center mb-12">
          <p className="text-xl text-gray-600">
            Help us improve by sharing your experience
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
          <ScrollArea maxHeight="60vh">
            <form onSubmit={handleSubmit} className="p-8 space-y-8">
            {/* Screen Selection */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                📱 Which screen are you providing feedback on? *
              </label>
              <select
                value={selectedScreen}
                onChange={(e) => setSelectedScreen(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition font-medium text-gray-900"
              >
                <option value="">Select a screen...</option>
                {screens.map((screen) => (
                  <option key={screen.id} value={screen.id}>
                    {screen.name} — {screen.description}
                  </option>
                ))}
                <option value="other">Other / Not Listed</option>
              </select>
              {selectedScreen === "other" && (
                <div className="mt-4 p-4 bg-indigo-50 border-2 border-indigo-300 rounded-lg">
                  <label className="block text-sm font-bold text-indigo-900 mb-2">
                    Please describe the screen/page name:
                  </label>
                  <input
                    type="text"
                    value={otherScreenName}
                    onChange={e => setOtherScreenName(e.target.value)}
                    placeholder="E.g., Payment, Checkout, Profile..."
                    className="w-full p-2 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3 text-sm"
                  />
                  <label className="block text-sm font-bold text-indigo-900 mb-2">
                    Page URL (where you faced the issue):
                  </label>
                  <input
                    type="text"
                    value={otherScreenUrl}
                    onChange={e => setOtherScreenUrl(e.target.value)}
                    placeholder="Paste the URL here..."
                    className="w-full p-2 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3 text-sm"
                  />
                  <label className="block text-sm font-bold text-indigo-900 mb-2">
                    Screenshot (optional):
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleScreenshotChange}
                    className="mb-2"
                  />
                  {screenshot && (
                    <div className="mb-2">
                      <img src={screenshot} alt="Screenshot preview" className="max-h-32 rounded border" />
                    </div>
                  )}
                  <p className="text-xs text-indigo-700 mt-2">
                    <strong>Note:</strong> This will help the admin add missing screens and resolve your issue faster.
                  </p>
                </div>
              )}
            </div>

            {/* Feedback Type */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-4">
                🎯 What type of feedback? *
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  {
                    value: "confusing",
                    label: "😕 Confusing — Hard to understand",
                    emoji: "😕",
                  },
                  {
                    value: "too_many_steps",
                    label: "😤 Too Many Steps — Process is tedious",
                    emoji: "😤",
                  },
                  { value: "slow", label: "🐌 Slow — Performance issue", emoji: "🐌" },
                  {
                    value: "missing_feature",
                    label: "💡 Missing Feature — Something is missing",
                    emoji: "💡",
                  },
                  { value: "other", label: "🤔 Other", emoji: "🤔" },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition ${
                      feedbackType === option.value
                        ? "border-indigo-600 bg-indigo-50 shadow-md"
                        : "border-gray-200 hover:border-indigo-400 bg-white hover:bg-indigo-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="feedbackType"
                      value={option.value}
                      checked={feedbackType === option.value}
                      onChange={(e) => setFeedbackType(e.target.value)}
                      className="w-4 h-4 text-indigo-600 accent-indigo-600"
                    />
                    <span className="ml-3 text-sm font-medium text-gray-900">
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Priority */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                ⚡ Priority Level
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition font-medium text-gray-900"
              >
                <option value="low">🟢 Low — Nice to have</option>
                <option value="medium">🟡 Medium — Should improve</option>
                <option value="high">🔴 High — Critical issue</option>
              </select>
            </div>

            {/* Feedback Text */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                📝 Describe your feedback *
              </label>
              <textarea
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Be specific and helpful. What did you experience? What could be improved?"
                rows={5}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition resize-none font-medium text-gray-900 placeholder-gray-500"
              />
              <p className="text-xs text-gray-500 mt-2">
                💡 Tip: The more specific you are, the more helpful your feedback
                will be
              </p>
            </div>

            {/* Feature Suggestion */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">
                ✨ Feature Suggestion (Optional)
              </label>
              <textarea
                value={featureSuggestion}
                onChange={(e) => setFeatureSuggestion(e.target.value)}
                placeholder="Have an idea for a new feature or improvement? Share it here..."
                rows={3}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition resize-none font-medium text-gray-900 placeholder-gray-500"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-lg hover:from-indigo-700 hover:to-purple-700 transition shadow-lg hover:shadow-xl text-lg"
            >
              🚀 Submit Feedback
            </button>
            </form>
          </ScrollArea>
        </div>

        <p className="text-xs text-gray-500 mt-8 text-center">
          💡 Your feedback helps us improve. All feedback is stored locally and
          never shared.
        </p>
      </div>
    </div>
  );
}
