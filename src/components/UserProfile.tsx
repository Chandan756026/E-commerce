"use client";

import { signOut, useSession } from "next-auth/react";
import Cookies from "js-cookie";
import Link from "next/link";
import { useState } from "react";

const UserProfile: React.FC = () => {
  const { data: session, status } = useSession();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    Cookies.remove("accessToken");
    Cookies.remove("refreshToken");
    await signOut({ callbackUrl: "/login" });
  };

  const name = session?.user?.name?.trim();
  const email = session?.user?.email;
  const image = session?.user?.image;
  const initial = (name || email || "U").charAt(0).toUpperCase();

  // Loading skeleton
  if (status === "loading") {
    return (
      <div className="flex items-center gap-5 animate-pulse">
        <div className="w-20 h-20 rounded-full bg-gray-200" />
        <div className="space-y-2">
          <div className="h-5 w-40 bg-gray-200 rounded" />
          <div className="h-4 w-56 bg-gray-100 rounded" />
        </div>
      </div>
    );
  }

  // Signed out
  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-5">
          <svg
            className="w-9 h-9 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-1">Not Signed In</h3>
        <p className="text-gray-500 mb-6 max-w-sm">
          Sign in to view your profile, orders, and saved items.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 bg-black text-white px-7 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
        >
          Sign In
        </Link>
      </div>
    );
  }

  // Signed in
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      <div className="flex items-center gap-5">
        <div className="relative">
          {image ? (
            <img
              src={image}
              alt={name || "User"}
              width={80}
              height={80}
              className="w-20 h-20 rounded-full object-cover ring-4 ring-gray-100"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-800 to-black flex items-center justify-center ring-4 ring-gray-100">
              <span className="text-2xl font-bold text-white">{initial}</span>
            </div>
          )}
          <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
        </div>
        <div className="min-w-0">
          <h3 className="text-xl font-bold text-gray-900 truncate">
            {name || "Welcome"}
          </h3>
          {email && (
            <p className="text-gray-500 text-sm truncate">{email}</p>
          )}
          <span className="inline-flex items-center gap-1.5 mt-2 text-xs font-medium text-green-700 bg-green-50 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            Active account
          </span>
        </div>
      </div>

      <button
        onClick={handleLogout}
        disabled={loggingOut}
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 hover:border-red-200 transition-colors disabled:opacity-50"
      >
        {loggingOut ? (
          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              className="opacity-25"
            />
            <path
              d="m12 2a10 10 0 0 1 10 10"
              stroke="currentColor"
              strokeWidth="4"
              className="opacity-75"
            />
          </svg>
        ) : (
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
        )}
        {loggingOut ? "Signing out..." : "Logout"}
      </button>
    </div>
  );
};

export default UserProfile;
