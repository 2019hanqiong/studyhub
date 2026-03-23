import Link from "next/link";

const PATHS = [
  { id: "python", title: "Python 全栈入门 → 就业", courses: 8, hours: 60, students: 12500, color: "from-green-400 to-emerald-500", desc: "从零基础到能够独立完成项目的 Python 全栈路径" },
  { id: "data", title: "数据分析师从小白到上岗", courses: 6, hours: 45, students: 8900, color: "from-blue-400 to-cyan-500", desc: "涵盖 Excel、SQL、Python 数据分析全流程" },
  { id: "ai", title: "AI/ML 快速入门", courses: 5, hours: 35, students: 6700, color: "from-purple-400 to-violet-500", desc: "机器学习 + 深度学习入门，适合有一定编程基础的学习者" },
  { id: "ielts", title: "雅思 7 分备考方案", courses: 4, hours: 80, students: 4500, color: "from-orange-400 to-red-500", desc: "听说读写全面备考，含真题资料包" },
  { id: "kaoyan", title: "考研数学全程", courses: 3, hours: 120, students: 7800, color: "from-gray-600 to-gray-800", desc: "高数 + 线代 + 概率论，配历年真题精选" },
];

export default function PathsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">🛤️ 学习路径</h1>
      <p className="text-gray-500 mb-8">从入门到精通，跟着路线图系统学习</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PATHS.map((path) => (
          <Link key={path.id} href={`/path/${path.id}`}>
            <div className={`card p-6 bg-gradient-to-br ${path.color} text-white`}>
              <div className="text-sm opacity-80 mb-1">🛤️ 学习路径</div>
              <h3 className="font-bold text-xl mb-2">{path.title}</h3>
              <p className="text-sm opacity-90 mb-4">{path.desc}</p>
              <div className="flex gap-4 text-sm opacity-80">
                <span>📚 {path.courses} 门课程</span>
                <span>⏱ {path.hours} 小时</span>
                <span>👥 {path.students.toLocaleString()} 人学习</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
