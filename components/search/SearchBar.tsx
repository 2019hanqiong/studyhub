"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface SearchBarProps { large?: boolean; }

export default function SearchBar({ large = false }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };
  return (
    <form onSubmit={handleSearch} className={`w-full ${large ? "max-w-2xl mx-auto" : "max-w-lg"}`}>
      <div className={`flex items-center bg-white rounded-xl border border-white/20 shadow-lg overflow-hidden ${large ? "px-5 py-3" : "px-4 py-2"}`}>
        <span className="text-gray-400 mr-3">🔍</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索课程、技能或话题，如：Python 入门、Machine Learning…"
          className={`flex-1 outline-none text-gray-900 placeholder-gray-400 ${large ? "text-lg" : "text-sm"}`}
        />
        <button type="submit" className={`btn-primary ${large ? "px-6 py-2 text-base" : "px-3 py-1.5 text-xs"}`}>
          搜索
        </button>
      </div>
    </form>
  );
}
