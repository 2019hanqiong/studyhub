interface Props { params: { id: string } }
export default function PathDetailPage({ params }: Props) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">Python 全栈入门 → 就业</h1>
      <p className="text-gray-500 mb-8">从零基础到能够独立完成项目的 Python 全栈路径 · 8门课程 · 约60小时</p>
      {["阶段一：Python 基础", "阶段二：Web 开发入门", "阶段三：数据库与后端", "阶段四：实战项目"].map((stage, i) => (
        <div key={stage} className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold">{i + 1}</div>
            <h3 className="font-semibold">{stage}</h3>
          </div>
          <div className="ml-4 border-l-2 border-indigo-200 pl-6 space-y-3">
            {[1, 2].map((j) => (
              <div key={j} className="bg-white rounded-lg border p-4 hover:shadow-md transition">
                <div className="font-medium text-sm mb-1">📚 Python 入门教程 · B站 · 15小时</div>
                <div className="text-xs text-gray-500">⭐ 4.8 · 🟢 入门</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
