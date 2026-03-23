"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🎓</span>
            <span className="font-bold text-lg text-indigo-700">学无界</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/search" className="text-sm text-gray-600 hover:text-indigo-600">探索课程</Link>
            <Link href="/paths" className="text-sm text-gray-600 hover:text-indigo-600">学习路径</Link>
            <Link href="/profile/favorites" className="text-sm text-gray-600 hover:text-indigo-600">我的收藏</Link>
            <Link href="/auth" className="btn-primary text-sm px-4 py-1.5">登录</Link>
          </div>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="text-xl">{menuOpen ? "✕" : "☰"}</span>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden pb-3 flex flex-col gap-2">
            <Link href="/search" className="text-sm text-gray-600 py-1">探索课程</Link>
            <Link href="/paths" className="text-sm text-gray-600 py-1">学习路径</Link>
            <Link href="/profile/favorites" className="text-sm text-gray-600 py-1">我的收藏</Link>
            <Link href="/auth" className="text-sm text-indigo-600 py-1">登录</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
