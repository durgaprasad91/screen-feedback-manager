"use client";

import { useState, useEffect } from "react";
import { useAdminAuth } from "@/context/AdminAuthContext";

export function AdminAuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, authenticate } = useAdminAuth();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-500 border-solid"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center p-4">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute top-40 right-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">🔐</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Access</h1>
            <p className="text-gray-600 text-sm">
              Enter password to access the admin panel
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (authenticate(password)) {
                setPassword("");
                setError(false);
              } else {
                setError(true);
                setPassword("");
              }
            }}
            className="space-y-4"
          >
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                placeholder="Enter admin password"
                className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition ${
                  error
                    ? "border-red-500 focus:border-red-600 bg-red-50"
                    : "border-gray-300 focus:border-indigo-600 focus:bg-indigo-50"
                }`}
                autoFocus
              />
              {error && (
                <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                  <span>❌</span> Incorrect password
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition shadow-lg hover:shadow-xl"
            >
              Unlock Admin Panel
            </button>
          </form>

          <p className="text-center text-xs text-gray-500 mt-6">
            💡 Hint: Try &quot;admin123&quot;
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
