"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-6">
              ✨ Feedback Management Made Simple
            </span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 text-gray-900">
            Collect <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">feedback</span>, Drive <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">growth</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            A lightweight, beautiful feedback tool that helps you collect user insights and improve your product. No backend required, instant feedback collection.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/feedback"
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-indigo-500/50 transition-all transform hover:scale-105"
            >
              💬 Submit Feedback
            </Link>
            <Link
              href="/admin"
              className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-all"
            >
              🔐 Admin Panel (Try: admin123)
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why FlowFix?</h2>
          <p className="text-lg text-gray-600">Everything you need to collect and act on feedback</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="group relative bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-5 transition"></div>
            <div className="relative z-10">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Easy to Use</h3>
              <p className="text-gray-600">
                Simple, intuitive interface. Users submit feedback in seconds. No friction, no complexity.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="group relative bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 opacity-0 group-hover:opacity-5 transition"></div>
            <div className="relative z-10">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Organized Insights</h3>
              <p className="text-gray-600">
                Feedback automatically organized by screen. Track priorities, types, and patterns at a glance.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="group relative bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-600 to-red-600 opacity-0 group-hover:opacity-5 transition"></div>
            <div className="relative z-10">
              <div className="text-4xl mb-4">🔐</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Secure Admin</h3>
              <p className="text-gray-600">
                Password-protected admin panel. Only authorized users can view and manage feedback.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-16 text-center">How It Works</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-start gap-4 mb-8">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-lg">1</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Users Submit Feedback</h3>
                  <p className="text-slate-300">
                    Navigate to "Submit Feedback", select a screen, choose feedback type and priority, then share your thoughts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-8">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center font-bold text-lg">2</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Feedback is Organized</h3>
                  <p className="text-slate-300">
                    All feedback is instantly organized by screen, making it easy to spot patterns and priorities.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start gap-4 mb-8">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-pink-600 flex items-center justify-center font-bold text-lg">3</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Admin Reviews & Acts</h3>
                  <p className="text-slate-300">
                    Admins log in to the secure panel, review feedback by screen, add new screens, and prioritize improvements.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-cyan-600 flex items-center justify-center font-bold text-lg">4</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Data Stays Local</h3>
                  <p className="text-slate-300">
                    All data is stored locally. No backend, no databases, no privacy concerns. Purely client-side.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to get started?</h2>
        <p className="text-xl text-gray-600 mb-8">Choose your role and begin collecting feedback.</p>
        
        <div className="grid md:grid-cols-2 gap-6">
          <Link
            href="/feedback"
            className="p-8 bg-white rounded-xl shadow-lg border-2 border-indigo-600 hover:shadow-xl transition-all group"
          >
            <div className="text-5xl mb-4">💬</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">I'm a User</h3>
            <p className="text-gray-600 mb-4">Share your experience and help improve the product</p>
            <span className="text-indigo-600 font-semibold group-hover:translate-x-1 transition-transform inline-block">
              Submit Feedback →
            </span>
          </Link>

          <Link
            href="/admin"
            className="p-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-lg hover:shadow-xl transition-all group"
          >
            <div className="text-5xl mb-4">🔐</div>
            <h3 className="text-2xl font-bold text-white mb-2">I'm an Admin</h3>
            <p className="text-indigo-100 mb-4">Review feedback and manage your screens (admin123)</p>
            <span className="text-white font-semibold group-hover:translate-x-1 transition-transform inline-block">
              Enter Admin Panel →
            </span>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-gray-600 text-sm">
          <p>💡 FlowFix — A lightweight feedback tool for product teams</p>
          <p className="mt-2">Built with Next.js, TypeScript & Tailwind CSS • No backend • All data local</p>
        </div>
      </footer>
    </div>
  );
}
