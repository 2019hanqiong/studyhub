import Link from "next/link";

interface Course {
  id: string;
  title: string;
  platform: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  rating: number;
  duration_hours: number;
  thumbnail: string;
  tags: string[];
  enroll_count?: number;
}

const PLATFORM_LABELS: Record<string, { label: string; color: string }> = {
  bilibili: { label: "B站", color: "bg-pink-100 text-pink-700" },
  coursera: { label: "Coursera", color: "bg-blue-100 text-blue-700" },
  edx: { label: "edX", color: "bg-orange-100 text-orange-700" },
  youtube: { label: "YouTube", color: "bg-red-100 text-red-700" },
  khan: { label: "可汗学院", color: "bg-green-100 text-green-700" },
};

const DIFFICULTY_LABELS = {
  beginner: { label: "入门", class: "difficulty-beginner" },
  intermediate: { label: "进阶", class: "difficulty-intermediate" },
  advanced: { label: "专家", class: "difficulty-advanced" },
};

export default function CourseCard({ course }: { course: Course }) {
  const platform = PLATFORM_LABELS[course.platform] || { label: course.platform, color: "bg-gray-100 text-gray-700" };
  const difficulty = DIFFICULTY_LABELS[course.difficulty];
  return (
    <Link href={`/course/${course.id}`}>
      <div className="card overflow-hidden hover:scale-[1.02] transition-transform">
        <div className="relative">
          <img src={course.thumbnail} alt={course.title} className="w-full h-40 object-cover" />
          <span className={`absolute top-2 left-2 text-xs px-2 py-0.5 rounded-full ${platform.color}`}>{platform.label}</span>
          <span className={`absolute top-2 right-2 text-xs px-2 py-0.5 rounded-full ${difficulty.class}`}>{difficulty.label}</span>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-2 line-clamp-2">{course.title}</h3>
          <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
            <span>⭐ {course.rating}</span>
            <span>⏱ {course.duration_hours}h</span>
            {course.enroll_count && <span>👥 {course.enroll_count}人学习</span>}
          </div>
          <div className="flex flex-wrap gap-1">
            {course.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
