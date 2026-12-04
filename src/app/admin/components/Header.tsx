"use client";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

export default function Header({
  setSidebarOpen,
}: {
  setSidebarOpen: (open: boolean) => void;
}) {
  return (
    <header className="sticky top-0 z-40 bg-white text-gray-900 shadow-lg border-b border-gray-200 px-6 lg:px-8 py-4">
      <div className="flex items-center justify-between">
        <button
          className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
          onClick={() => setSidebarOpen(true)}
        >
          <svg
            className="w-6 h-6 text-gray-900"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        <div className="flex items-center space-x-4 ml-auto">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            View site
          </Link>
          <div className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer">
            <div className="w-8 h-8 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
              <span className="text-gray-800 font-medium text-sm">AD</span>
            </div>
            <span className="text-gray-700 font-medium text-sm">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
