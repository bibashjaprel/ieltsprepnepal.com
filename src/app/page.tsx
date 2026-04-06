import type { Metadata } from "next";
import Link from "next/link";
import { CourseCard } from "@/components/CourseCard";
import { FAQ } from "@/components/FAQ";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Hero } from "@/components/Hero";
import { RoadmapTeaser } from "@/components/RoadmapTeaser";
import { MockTestsSection } from "@/components/MockTestsSection";
import { PromoBanner } from "@/components/PromoBanner";
import { JsonLd } from "@/components/JsonLd";
import { TestimonialCard } from "@/components/TestimonialCard";
import { Button } from "@/components/Button";
import { courses } from "@/data/courses";
import { faqs } from "@/data/faqs";
import { testimonials } from "@/data/testimonials";
import {
  DEFAULT_KEYWORDS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import { courseListJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "IELTS Coaching Nepal | Best IELTS Preparation in Kathmandu",
  description: SITE_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `Best IELTS Preparation in Nepal | ${SITE_NAME}`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: "website",
  },
};

export default function HomePage() {
  const preview = courses.slice(0, 3);

  return (
    <>
      <JsonLd data={courseListJsonLd(preview)} />
      {/* <PromoBanner /> */}
      <Hero />
      <FeaturesSection />
      <MockTestsSection />
      <RoadmapTeaser />

      <section
        className="border-y border-slate-200 bg-slate-50/80 py-16"
        aria-labelledby="courses-preview-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2
                id="courses-preview-heading"
                className="text-3xl font-bold tracking-tight text-slate-900"
              >
                IELTS courses built for Nepali learners
              </h2>
              <p className="mt-3 text-lg text-slate-600">
                Choose a track that matches your timeline—whether you need full IELTS
                preparation in Kathmandu or focused online coaching anywhere in Nepal.
              </p>
            </div>
            <Button href="/courses" variant="secondary" className="shrink-0">
              Browse all courses
            </Button>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {preview.map((course, i) => (
              <CourseCard key={course.slug} course={course} priority={i === 0} />
            ))}
          </div>
        </div>
      </section>

      <section
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
        aria-labelledby="testimonials-heading"
      >
        <div className="max-w-2xl">
          <h2
            id="testimonials-heading"
            className="text-3xl font-bold tracking-tight text-slate-900"
          >
            Results from real students
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Our IELTS classes emphasize measurable progress—through mocks, feedback, and
            consistent practice.
          </p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </section>

      <section
        className="border-t border-slate-200 bg-white py-16"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 id="faq-heading" className="text-3xl font-bold tracking-tight text-slate-900">
                Frequently asked questions
              </h2>
              <p className="mt-3 text-lg text-slate-600">
                Quick answers about IELTS coaching in Nepal, schedules, and how we help
                you prepare efficiently.
              </p>
              <p className="mt-6 text-sm text-slate-600">
                Looking for{" "}
                <Link href="/blog" className="font-semibold text-teal-700 underline-offset-2 hover:underline">
                  IELTS tips and articles
                </Link>
                ? Start with our blog for SEO-friendly guides.
              </p>
            </div>
            <FAQ items={faqs} />
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-teal-700 py-14" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <h2 id="cta-heading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Ready to start your IELTS preparation?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-teal-50">
            Tell us your goal band and exam date—we will recommend the right course and
            next available batch for IELTS preparation in Nepal.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contact" variant="outline" className="border-white bg-white text-teal-800 hover:bg-teal-50">
              Contact
            </Button>
            <Button href="/courses" variant="secondary" className="bg-slate-900 text-white hover:bg-slate-800">
              View courses
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
