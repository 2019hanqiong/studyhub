"use client";
import { useState } from "react";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-4xl">🎓</span>
          <h1 className="text-2xl font-bold mt-3">欢迎使用学无界</h1>
          <p className="text-gray-500 mt-1">登录后解锁收藏、AI摘要等功能</p>
        </div>
        <div className="bg-white rounded-2xl border shadow-sm p-8">
          <div className="flex gap-4 mb-6">
            <button onClick={() => setMode("login")} className={`flex-1 py-2 rounded-lg font-medium text-sm ${mode === "login" ? "bg-indigo-600 text-white" : "bg-gray-100"}`}>登录</button>
            <button onClick={() => setMode("register")} className={`flex-1 py-2 rounded-lg font-medium text-sm ${mode === "register" ? "bg-indigo-600 text-white" : "bg-gray-100"}`}>注册</button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">邮箱</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">密码</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <button className="btn-primary w-full py-2.5">{mode === "login" ? "登录" : "注册"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
