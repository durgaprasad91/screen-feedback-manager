"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFeedback } from "../context/FeedbackContext";

const icons = {
  admin: (
    <svg className="w-5 h-5 mr-1 inline-block" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
  ),
  feedback: (
    <svg className="w-5 h-5 mr-1 inline-block" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m-2 8a9 9 0 110-18 9 9 0 010 18z"/></svg>
  ),
  submit: (
    <svg className="w-5 h-5 mr-1 inline-block" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
  ),
};

const Navbar = () => {
  const pathname = usePathname();
  const { feedback, deletedFeedback, unseenUpdates } = useFeedback();
  const [menuOpen, setMenuOpen] = useState(false);
  const unseenCount = unseenUpdates?.length || 0;

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 flex items-center justify-between sticky top-0 z-50 shadow-lg">
      <div className="flex items-center gap-2">
        <Link href="/" className="font-extrabold text-2xl tracking-tight text-white font-sans drop-shadow-lg select-none hover:opacity-90 transition" style={{ fontFamily: 'Poppins, Inter, sans-serif' }}>
          FlowFix
        </Link>
      </div>
      {/* Desktop Nav */}
      <div className="hidden md:flex gap-6 items-center">
        <Link href="/admin" className={`flex items-center gap-1 px-4 py-2 rounded-lg transition font-semibold text-white hover:bg-white/10 ${pathname === "/admin" ? "bg-white/20" : ""}`}>{icons.admin}Admin</Link>
        <Link href="/my-feedback" className={`flex items-center gap-1 px-4 py-2 rounded-lg transition font-semibold text-white hover:bg-white/10 ${pathname === "/my-feedback" ? "bg-white/20" : ""} relative`}>
          {icons.feedback}My Feedback
          {unseenCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[18px] text-center animate-pulse" title={`${unseenCount} feedback item(s) updated by admin`}>
              {unseenCount}
            </span>
          )}
        </Link>
        <Link href="/feedback" className={`flex items-center gap-1 px-4 py-2 rounded-lg transition font-semibold text-white hover:bg-white/10 ${pathname === "/feedback" ? "bg-white/20" : ""}`}>{icons.submit}Submit Feedback</Link>
      </div>
      {/* Mobile menu button */}
      <button
        className="md:hidden flex items-center px-2 py-1 border border-white/30 rounded text-white"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      {/* Mobile menu dropdown */}
      {menuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm md:hidden z-40"
            onClick={() => setMenuOpen(false)}
          />
          {/* Menu */}
          <div className="fixed top-16 right-4 bg-white border-2 border-indigo-200 rounded-2xl shadow-2xl flex flex-col gap-1 p-2 md:hidden z-50 min-w-[200px] animate-fade-in">
            <Link 
              href="/admin" 
              className={`flex items-center gap-2 px-4 py-3 rounded-xl transition font-semibold text-indigo-700 hover:bg-indigo-50 ${pathname === "/admin" ? "bg-indigo-100 border border-indigo-300" : ""}`} 
              onClick={() => setMenuOpen(false)}
            >
              {icons.admin}Admin
            </Link>
            <Link 
              href="/my-feedback" 
              className={`flex items-center justify-between gap-2 px-4 py-3 rounded-xl transition font-semibold text-indigo-700 hover:bg-indigo-50 ${pathname === "/my-feedback" ? "bg-indigo-100 border border-indigo-300" : ""} relative`} 
              onClick={() => setMenuOpen(false)}
            >
              <span className="flex items-center gap-2">
                {icons.feedback}My Feedback
              </span>
              {unseenCount > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5 min-w-[20px] text-center animate-pulse" title={`${unseenCount} feedback item(s) updated by admin`}>
                  {unseenCount}
                </span>
              )}
            </Link>
            <Link 
              href="/feedback" 
              className={`flex items-center gap-2 px-4 py-3 rounded-xl transition font-semibold text-indigo-700 hover:bg-indigo-50 ${pathname === "/feedback" ? "bg-indigo-100 border border-indigo-300" : ""}`} 
              onClick={() => setMenuOpen(false)}
            >
              {icons.submit}Submit Feedback
            </Link>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;
