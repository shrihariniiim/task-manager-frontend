// src/components/Navbar.jsx
import React from "react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Navbar({ user }) {
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    toast.success("Signed out successfully");
  };

  return (
    <header className="border-b border-white/5 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-500/20 border border-brand-500/30 flex items-center justify-center">
            <svg className="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <span className="font-display text-lg font-bold text-white">TaskFlow</span>
        </div>

        {/* User info + logout */}
        <div className="flex items-center gap-3">
          {user?.photoURL && (
            <img
              src={user.photoURL}
              alt={user.displayName || "User"}
              className="w-8 h-8 rounded-full border border-white/10"
              referrerPolicy="no-referrer"
            />
          )}
          <span className="text-slate-400 text-sm hidden sm:block">
            {user?.displayName || user?.email}
          </span>
          <button
            onClick={handleLogout}
            className="text-slate-400 hover:text-white text-sm px-3 py-1.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
