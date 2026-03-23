export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <div className="text-2xl mb-2">🎓 学无界</div>
        <p className="text-sm mb-4">让学习没有门槛</p>
        <div className="flex justify-center gap-6 text-xs">
          <Link href="/docs/MVP.md" className="hover:text-white">需求文档</Link>
          <span>© 2026 学无界</span>
        </div>
      </div>
    </footer>
  );
}
import Link from "next/link";
