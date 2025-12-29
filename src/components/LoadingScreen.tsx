"use client";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center z-50">
      <div className="text-center">
        {/* Logo/Title */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-2 drop-shadow-lg">
            FlowFix
          </h1>
          <p className="text-indigo-100 text-lg">Loading your feedback tool...</p>
        </div>

        {/* Loading Spinner */}
        <div className="flex justify-center items-center space-x-2">
          <div className="w-3 h-3 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-3 h-3 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-3 h-3 bg-white rounded-full animate-bounce"></div>
        </div>

        {/* Skeleton Preview */}
        <div className="mt-12 max-w-md mx-auto px-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 space-y-4">
            <div className="h-4 bg-white/20 rounded animate-pulse w-3/4"></div>
            <div className="h-4 bg-white/20 rounded animate-pulse w-full"></div>
            <div className="h-4 bg-white/20 rounded animate-pulse w-5/6"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

