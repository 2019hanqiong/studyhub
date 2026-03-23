import Link from "next/link";
import SearchBar from "@/components/search/SearchBar";
import CourseCard from "@/components/course/CourseCard";

const FEATURED_COURSES = [
  { id: "1", title: "Python 全套入门教程（2024新版）", platform: "bilibili", difficulty: "beginner", rating: 4.8, duration_hours: 15, thumbnail: "https://picsum.photos/seed/py/400/225", tags: ["Python", "入门", "编程"] },
  { id: "2", title: "Machine Learning", platform: "coursera", difficulty: "intermediate", rating: 4.7, duration_hours: 60, thumbnail: "https://picsum.photos/seed/ml/400/225", tags: ["机器学习", "AI", "数据科学"] },
  { id: "3", title: "CS50: Introduction to Computer Science", platform: "edx", difficulty: "beginner", rating: 4.9, duration_hours: 120, thumbnail: "https://picsum.photos/seed/cs50/400/225", tags: ["计算机", "CS", "入门"] },
  { id: "4", title: "深度学习入门：从零实现 CNN", platform: "bilibili", difficulty: "intermediate", rating: 4.6, duration_hours: 25, thumbnail: "https://picsum.photos/seed/dl/400/225", tags: ["深度学习", "神经网络", "Python"] },
  { id: "5", title: "IELTS Academic 7分备考", platform: "youtube", difficulty: "intermediate", rating: 4.5, duration_hours: 40, thumbnail: "https://picsum.photos/seed/ielts/400/225", tags: ["雅思", "英语", "留学"] },
  { id: "6", title: "商务数据分析与可视化", platform: "coursera", difficulty: "intermediate", rating: 4.4, duration_hours: 18, thumbnail: "https://picsum.photos/seed/biz/400/225", tags: ["数据分析", "Excel", "商业"] },
];

const CATEGORIES = [
  { name: "编程开发", icon: "💻", count: 156 },
  { name: "数据科学", icon: "📊", count: 89 },
  { name: "人工智能", icon: "🤖", count: 67 },
  { name: "商业管理", icon: "💼", count: 43 },
  { name: "设计创意", icon: "🎨", count: 52 },
  { name: "语言学习", icon: "🌍", count: 78 },
  { name: "考研考公", icon: "📚", count: 34 },
];

const LEARNING_PATHS = [
  { id: "python", title: "Python 全栈入门 → 就业", courses: 8, hours: 60, color: "from-green-400 to-emerald-500" },
  { id: "data", title: "数据分析师从小白到上岗", courses: 6, hours: 45, color: "from-blue-400 to-cyan-500" },
  { id: "ai", title: "AI/ML 快速入门", courses: 5, hours: 35, color: "from-purple-400 to-violet-500" },
];

export default function HomePage() {
  return (
    <div className="pb-16">
      {/* Hero 区域 */}
      <section className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            学无界 <span className="text-yellow-300">GlobalLearn</span>
          </h1>
          <p className="text-lg text-indigo-100 mb-8">
            帮学生用中文一站式搜索全球优质学习资源<br />
            覆盖 Coursera · edX · B站 · YouTube 等平台
          </p>
          <SearchBar large />
        </div>
      </section>

      {/* 分类导航 */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/search?category=${encodeURIComponent(cat.name)}`}
              className="flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full hover:border-indigo-300 hover:bg-indigo-50 transition-colors"
            >
              <span>{cat.icon}</span>
              <span className="text-sm font-medium">{cat.name}</span>
              <span className="text-xs text-gray-400">{cat.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 学习路径入口 */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-gray-900">🛤️ 学习路径</h2>
          <Link href="/paths" className="text-sm text-indigo-600 hover:text-indigo-700">查看全部 →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LEARNING_PATHS.map((path) => (
            <Link key={path.id} href={`/path/${path.id}`}>
              <div className={`card p-5 bg-gradient-to-br ${path.color} text-white`}>
                <div className="text-sm opacity-80 mb-2">🛤️ 学习路径</div>
                <div className="font-bold text-lg mb-3">{path.title}</div>
                <div className="flex gap-4 text-sm opacity-90">
                  <span>📚 {path.courses} 门课程</span>
                  <span>⏱ {path.hours} 小时</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 编辑精选 */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-gray-900">⭐ 编辑精选</h2>
          <Link href="/search?sort=featured" className="text-sm text-indigo-600 hover:text-indigo-700">查看全部 →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURED_COURSES.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* 本周热门 */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold text-gray-900 mb-5">🔥 本周热门</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURED_COURSES.slice(0, 3).map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </div>
  );
}
