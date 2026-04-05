import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { Card } from "@/components/Card";
import { getAllCourseSlugs, getCourseBySlug } from "@/data/courses";
import { DEFAULT_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/site";
import { courseJsonLd } from "@/lib/structured-data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllCourseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) {
    return { title: "Course not found" };
  }
  const url = `/courses/${course.slug}`;
  return {
    title: course.title,
    description: course.summary,
    keywords: [...DEFAULT_KEYWORDS, course.title, "IELTS preparation Kathmandu"],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${course.title} | ${SITE_NAME}`,
      description: course.summary,
      url,
      type: "website",
      images: [{ url: course.imageSrc, alt: course.imageAlt }],
    },
  };
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const jsonLd = courseJsonLd(course);

  return (
    <>
      <JsonLd data={jsonLd} />
      <article className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <nav className="text-sm text-slate-600" aria-label="Breadcrumb">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/" className="hover:text-slate-900">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/courses" className="hover:text-slate-900">
                  Courses
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="font-medium text-slate-900">{course.title}</li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-start">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <Image
                src={course.imageSrc}
                alt={course.imageAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <header>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
                  {course.format}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {course.level}
                </span>
              </div>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {course.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                {course.summary}
              </p>
              <dl className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-600">Duration</dt>
                  <dd className="font-semibold text-slate-900">
                    {course.durationWeeks} weeks
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-600">Tuition</dt>
                  <dd className="font-semibold text-slate-900">
                    NPR {course.priceNpr.toLocaleString()}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-600">Website</dt>
                  <dd className="font-semibold text-slate-900">
                    <a href={SITE_URL} className="text-teal-700 hover:underline">
                      {SITE_URL.replace(/^https?:\/\//, "")}
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" variant="primary" className="justify-center px-6 py-3">
                  Enroll / ask a question
                </Button>
                <Button href="/courses" variant="outline" className="justify-center px-6 py-3">
                  Back to courses
                </Button>
              </div>
            </header>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-slate-900">Overview</h2>
              <div className="mt-4 space-y-4 text-slate-700 leading-relaxed">
                {course.description.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
            <aside>
              <Card>
                <h2 className="text-lg font-semibold text-slate-900">What you will gain</h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-700">
                  {course.outcomes.map((o) => (
                    <li key={o} className="flex gap-2">
                      <span className="mt-1 text-teal-600" aria-hidden>
                        ✓
                      </span>
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
