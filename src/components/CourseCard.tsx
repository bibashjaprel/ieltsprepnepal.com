import Image from "next/image";
import Link from "next/link";
import type { Course } from "@/data/types";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";

type CourseCardProps = {
  course: Course;
  priority?: boolean;
};

export function CourseCard({ course, priority }: CourseCardProps) {
  return (
    <Card className="flex h-full flex-col overflow-hidden p-0">
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={course.imageSrc}
          alt={course.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
          priority={priority}
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
            {course.format}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
            {course.level}
          </span>
        </div>
        <h3 className="mt-3 text-lg font-semibold text-slate-900">
          <Link
            href={`/courses/${course.slug}`}
            className="hover:text-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          >
            {course.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {course.summary}
        </p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <p className="text-sm text-slate-500">
            <span className="font-semibold text-slate-900">
              NPR {course.priceNpr.toLocaleString()}
            </span>
            <span className="text-slate-500"> · {course.durationWeeks} weeks</span>
          </p>
          <Button href={`/courses/${course.slug}`} variant="outline" className="px-3 py-2 text-xs">
            Details
          </Button>
        </div>
      </div>
    </Card>
  );
}
