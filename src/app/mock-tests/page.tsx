import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { DEFAULT_KEYWORDS, SITE_NAME } from "@/lib/site";

const title = "IELTS Mock Tests Online";

const description =
  "Take full IELTS mock tests on IELTS Prep Nepal: listening, academic reading, writing Task 1 & 2, and speaking with timers—practice all four skills in one place.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    ...DEFAULT_KEYWORDS,
    "IELTS mock test online",
    "IELTS practice test Nepal",
    "IELTS reading practice",
    "IELTS writing practice",
  ],
  alternates: {
    canonical: "/mock-tests",
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/mock-tests",
    type: "website",
  },
};

const modules = [
  {
    href: "/mock-tests/listening",
    name: "Listening",
    icon: "🎧",
    blurb: "Parts 1–4 audio tests with MCQs and transcripts after submission.",
  },
  {
    href: "/mock-tests/reading",
    name: "Reading",
    icon: "📖",
    blurb: "Academic passages with TFNG, MCQs, and instant scoring.",
  },
  {
    href: "/mock-tests/writing",
    name: "Writing",
    icon: "✍️",
    blurb: "Task 1 & 2 prompts with timer, word count, and structured answers.",
  },
  {
    href: "/mock-tests/speaking",
    name: "Speaking",
    icon: "🎙️",
    blurb: "Full Part 1–3 simulation with prep timer and optional recording.",
  },
];

export default function MockTestsHubPage() {
  return (
    <div className="border-b border-slate-200 bg-gradient-to-b from-teal-50/70 to-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">

        {/* Header */}
        <header className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Practice IELTS like the real exam
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Take full mock tests for listening, reading, writing, and speaking—
            with realistic timers and exam-style questions designed for Nepali students.
          </p>
        </header>

        {/* Modules */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {modules.map((m) => (
            <Link key={m.href} href={m.href} className="group block">
              <Card className="h-full p-6 transition-all duration-200 group-hover:shadow-lg group-hover:-translate-y-1">

                <div className="text-2xl">{m.icon}</div>

                <h2 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-teal-800">
                  {m.name}
                </h2>

                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {m.blurb}
                </p>

                <span className="mt-4 inline-flex text-sm font-semibold text-teal-700 group-hover:underline">
                  Start practice →
                </span>
              </Card>
            </Link>
          ))}
        </div>

        {/* Full Mock CTA */}
        <Card className="mt-12 p-6 sm:p-8 border-2 border-teal-100">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Full IELTS Mock Test
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Complete all sections in one guided exam flow—just like test day.
              </p>
            </div>

            <Button
              href="/mock-tests/full"
              variant="primary"
              className="shrink-0 px-6 text-base"
            >
              Start Full Test →
            </Button>
          </div>
        </Card>

        {/* Trust + Tip */}
        <div className="mt-10 space-y-2">
          <p className="text-sm text-slate-600">
            ✔ Designed for Nepali IELTS students
            ✔ Real exam format + timed environment
          </p>

          <p className="text-sm text-slate-600">
            Tip: Replace demo audio in{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
              src/data/mock-tests/listening.ts
            </code>{" "}
            with licensed recordings.
          </p>

          <p className="text-sm text-slate-600">
            Need expert feedback?{" "}
            <Link
              href="/contact"
              className="font-semibold text-teal-700 hover:underline"
            >
              Contact us
            </Link>{" "}
            for scoring & coaching add-ons.
          </p>
        </div>
      </div>
    </div>
  );
}
