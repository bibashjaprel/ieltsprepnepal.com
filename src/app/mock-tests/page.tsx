import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { DEFAULT_KEYWORDS, SITE_NAME } from "@/lib/site";

const title = "IELTS Mock Tests Online";

const description =
  "Take full IELTS mock tests on IELTS Prep Nepal: listening, academic reading, writing Task 1 & 2, and speaking with timers—practice the four skills in one place.";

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
    blurb: "Parts 1–2 demo audio, MCQs, transcripts after submit.",
  },
  {
    href: "/mock-tests/reading",
    name: "Reading",
    blurb: "Academic passage, TFNG + MCQ, instant scoring.",
  },
  {
    href: "/mock-tests/writing",
    name: "Writing",
    blurb: "Task 1 + Task 2 prompts, word count, full-paper timer.",
  },
  {
    href: "/mock-tests/speaking",
    name: "Speaking",
    blurb: "Parts 1–3 cues, Part 2 prep timer, optional recording.",
  },
];

export default function MockTestsHubPage() {
  return (
    <div className="border-b border-slate-200 bg-gradient-to-b from-teal-50/70 to-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            IELTS mock tests — all skills
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Practice listening, reading, writing, and speaking in your browser with{" "}
            <span className="font-semibold text-slate-800">realistic timers</span>. Reading
            and listening include auto-scored questions; writing and speaking include
            structured tasks (teacher or AI scoring can be added later).
          </p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {modules.map((m) => (
            <Link key={m.href} href={m.href} className="group block">
              <Card className="h-full p-6 transition group-hover:border-teal-300 group-hover:shadow-md">
                <h2 className="text-lg font-bold text-slate-900 group-hover:text-teal-800">
                  {m.name}
                </h2>
                <p className="mt-2 text-sm text-slate-600">{m.blurb}</p>
                <span className="mt-4 inline-flex text-sm font-semibold text-teal-700">
                  Open mock →
                </span>
              </Card>
            </Link>
          ))}
        </div>

        <Card className="mt-10 p-6 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Full mock (all sections)</h2>
              <p className="mt-2 text-sm text-slate-600">
                Listening → Reading → Writing → Speaking in one guided flow.
              </p>
            </div>
            <Button href="/mock-tests/full" variant="primary" className="shrink-0 px-6">
              Start full mock
            </Button>
          </div>
        </Card>

        <p className="mt-10 text-sm text-slate-600">
          Tip: replace demo listening audio with your licensed recordings in{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">src/data/mock-tests/listening.ts</code>.
          Need human scoring?{" "}
          <Link href="/contact" className="font-semibold text-teal-700 hover:underline">
            Contact us
          </Link>{" "}
          for coaching add-ons.
        </p>
      </div>
    </div>
  );
}
