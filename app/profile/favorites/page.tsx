import CourseCard from "@/components/course/CourseCard";
const MOCK_FAVORITES = [
  { id: "1", title: "Python 全套入门教程（2024新版）", platform: "bilibili", difficulty: "beginner", rating: 4.8, duration_hours: 15, thumbnail: "https://picsum.photos/seed/py/400/225", tags: ["Python", "入门"] },
  { id: "2", title: "Machine Learning", platform: "coursera", difficulty: "intermediate", rating: 4.7, duration_hours: 60, thumbnail: "https://picsum.photos/seed/ml/400/225", tags: ["机器学习", "AI"] },
];
export default function FavoritesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">💾 我的收藏</h1>
        <button className="text-sm text-gray-500 hover:text-gray-700">导出清单</button>
      </div>
      <div className="flex gap-4 border-b mb-6">
        {["全部", "计划学习", "学习中", "已完成"].map((tab, i) => (
          <button key={tab} className={`pb-3 px-1 text-sm font-medium border-b-2 ${i === 1 ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-500"}`}>{tab}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {MOCK_FAVORITES.map((course) => <CourseCard key={course.id} course={course} />)}
      </div>
    </div>
  );
}
