import Link from "next/link";
interface Props { params: { id: string } }
const MOCK_COURSE = {
  id: "1", title: "Python 全套入门教程（2024新版）", platform: "bilibili",
  difficulty: "beginner", rating: 4.8, duration_hours: 15, enroll_count: 1200000,
  description: "从零开始学习 Python 编程，适合完全没有编程基础的小白。课程涵盖 Python 基础语法、条件判断、循环、函数、文件操作等核心知识，并配有大量实战练习项目。",
  has_subtitle: true, is_free: true, tags: ["Python", "入门", "编程", "零基础"],
  thumbnail: "https://picsum.photos/seed/py/800/450", url: "https://www.bilibili.com",
};
export default function CourseDetailPage({ params }: Props) {
  const course = MOCK_COURSE;
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-5 gap-6">
        <div className="md:col-span-3">
          <div className="rounded-xl overflow-hidden bg-black aspect-video flex items-center justify-center text-white">
            <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover opacity-80" />
          </div>
          <div className="mt-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{course.title}</h1>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="tag">B站</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700">入门</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">⭐ {course.rating}</span>
              <span className="text-xs text-gray-500">⏱ {course.duration_hours}h</span>
              <span className="text-xs text-gray-500">👥 {course.enroll_count?.toLocaleString()}</span>
            </div>
            <p className="text-gray-600 leading-relaxed">{course.description}</p>
            <div className="flex flex-wrap gap-1 mt-3">
              {course.tags.map((tag) => <span key={tag} className="tag">#{tag}</span>)}
            </div>
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="bg-white rounded-xl border p-5 sticky top-20">
            <a href={course.url} target="_blank" rel="noopener noreferrer" className="btn-primary w-full block text-center mb-3">查看原站 →</a>
            <button className="btn-secondary w-full">⭐ 收藏</button>
            <div className="mt-5 p-4 bg-indigo-50 rounded-lg">
              <div className="font-semibold text-sm text-indigo-700 mb-2">📖 3 句话了解这门课</div>
              <p className="text-sm text-gray-600 leading-relaxed">这门课专为编程零基础小白设计，涵盖语法核心+实战项目，配合练习题学习效果更佳，看完可以独立写小工具。</p>
              <button className="mt-3 text-xs text-indigo-600">翻译原文 →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
