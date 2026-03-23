"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import SearchBar from "@/components/search/SearchBar";
import CourseCard from "@/components/course/CourseCard";

const MOCK_RESULTS = [
  { id: "1", title: "Python 全套入门教程（2024新版）", platform: "bilibili", difficulty: "beginner", rating: 4.8, duration_hours: 15, thumbnail: "https://picsum.photos/seed/py/400/225", tags: ["Python", "入门", "编程"] },
  { id: "2", title: "Machine Learning", platform: "coursera", difficulty: "intermediate", rating: 4.7, duration_hours: 60, thumbnail: "https://picsum.photos/seed/ml/400/225", tags: ["机器学习", "AI", "数据科学"] },
  { id: "3", title: "CS50: Introduction to Computer Science", platform: "edx", difficulty: "beginner", rating: 4.9, duration_hours: 120, thumbnail: "https://picsum.photos/seed/cs50/400/225", tags: ["计算机", "CS", "入门"] },
  { id: "4", title: "深度学习入门：从零实现 CNN", platform: "bilibili", difficulty: "intermediate", rating: 4.6, duration_hours: 25, thumbnail: "https://picsum.photos/seed/dl/400/225", tags: ["深度学习", "神经网络", "Python"] },
];

function SearchContent() {
  const params = useSearchParams();
  const q = params.get("q") || "";
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6"><SearchBar /></div>
      <div className="flex gap-8">
        {/* 筛选侧边栏 */}
        <aside className="w-52 flex-shrink-0 hidden md:block">
          <div className="bg-white rounded-xl border p-4">
            <h3 className="font-semibold mb-3">来源平台</h3>
            {["全部", "Coursera", "edX", "B站", "YouTube"].map((p) => (
              <label key={p} className="flex items-center gap-2 py-1.5 text-sm">
                <input type="radio" name="platform" defaultChecked={p === "全部"} /> {p}
              </label>
            ))}
            <h3 className="font-semibold mt-4 mb-3">难度</h3>
            {["全部", "🟢 入门", "🟡 进阶", "🔴 专家"].map((d) => (
              <label key={d} className="flex items-center gap-2 py-1.5 text-sm">
                <input type="radio" name="difficulty" defaultChecked={d === "全部"} /> {d}
              </label>
            ))}
          </div>
        </aside>
        {/* 结果列表 */}
        <div className="flex-1">
          <h2 className="text-lg font-semibold mb-4">
            {q ? `搜索 "${q}" 的结果` : "所有课程"} · {MOCK_RESULTS.length} 个结果
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MOCK_RESULTS.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="text-center py-20">加载中...</div>}>
      <SearchContent />
    </Suspense>
  );
}
