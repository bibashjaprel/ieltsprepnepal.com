import type { Metadata } from "next";
import { CourseCard } from "@/components/CourseCard";
import { courses } from "@/data/courses";
import { DEFAULT_KEYWORDS, SITE_NAME } from "@/lib/site";

const title = "IELTS Courses in Nepal";
const description =
  "Compare IELTS preparation courses in Nepal—bootcamp, speaking & writing intensive, and reading & listening mastery. Hybrid, online, and in-person options in Kathmandu.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [...DEFAULT_KEYWORDS, "IELTS course Nepal", "IELTS bootcamp Kathmandu"],
  alternates: {
    canonical: "/courses",
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/courses",
    type: "website",
  },
};

export default function CoursesPage() {
  return (
    <div className="border-b border-slate-200 bg-gradient-to-b from-teal-50/60 to-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            IELTS preparation courses
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Transparent schedules, realistic mock tests, and coaching aligned to IELTS
            band descriptors—designed for students seeking{" "}
            <span className="font-semibold text-slate-800">IELTS coaching Nepal</span>{" "}
            can trust. Pick a course, then enroll when you are ready.
          </p>
        </header>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, i) => (
            <CourseCard key={course.slug} course={course} priority={i < 2} />
          ))}
        </div>
      </div>
    </div>
  );
}
