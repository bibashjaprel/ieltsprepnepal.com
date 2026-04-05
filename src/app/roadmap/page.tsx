import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { IELTSRoadmap } from "@/components/IELTSRoadmap";
import { JsonLd } from "@/components/JsonLd";
import { ieltsRoadmapPhases, roadmapOverview } from "@/data/roadmap";
import { DEFAULT_KEYWORDS, SITE_NAME } from "@/lib/site";
import { ieltsRoadmapHowToJsonLd } from "@/lib/structured-data";

const title = "IELTS Study Roadmap";

const description =
  "A complete week-by-week IELTS preparation roadmap for Nepal: diagnostic, foundation, reading & listening, speaking & writing, full mocks, and exam week—plus links to courses and articles.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    ...DEFAULT_KEYWORDS,
    "IELTS study plan",
    "IELTS roadmap",
    "IELTS preparation timeline Nepal",
  ],
  alternates: {
    canonical: "/roadmap",
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/roadmap",
    type: "website",
  },
};

export default function RoadmapPage() {
  return (
    <>
      <JsonLd data={ieltsRoadmapHowToJsonLd(ieltsRoadmapPhases)} />
      <div className="border-b border-slate-200 bg-gradient-to-b from-teal-50/70 to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <header className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-800">
              {roadmapOverview.title}
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Full IELTS preparation roadmap
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              {roadmapOverview.subtitle} Use this as a self-study spine—or pair it with{" "}
              <Link href="/courses" className="font-semibold text-teal-700 underline-offset-2 hover:underline">
                guided IELTS classes Nepal
              </Link>{" "}
              for feedback and accountability.
            </p>
          </header>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Card className="p-5">
              <p className="text-xs font-semibold uppercase text-slate-500">Typical length</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {roadmapOverview.estimatedWeeks} weeks
              </p>
              <p className="mt-1 text-sm text-slate-600">Adjust after your diagnostic.</p>
            </Card>
            <Card className="p-5">
              <p className="text-xs font-semibold uppercase text-slate-500">Study load</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {roadmapOverview.weeklyHours} hrs / week
              </p>
              <p className="mt-1 text-sm text-slate-600">Split across skills + review.</p>
            </Card>
            <Card className="p-5">
              <p className="text-xs font-semibold uppercase text-slate-500">Where this fits</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                Kathmandu &amp; online Nepal
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Same roadmap for{" "}
                <span className="font-medium text-slate-800">IELTS preparation Kathmandu</span>{" "}
                students and remote learners.
              </p>
            </Card>
          </div>

          <section className="mt-14" aria-labelledby="phases-heading">
            <h2 id="phases-heading" className="sr-only">
              Roadmap phases
            </h2>
            <IELTSRoadmap phases={ieltsRoadmapPhases} />
          </section>

          <section
            className="mt-16 rounded-2xl border border-teal-200 bg-teal-50/50 p-8"
            aria-labelledby="next-steps-heading"
          >
            <h2 id="next-steps-heading" className="text-xl font-bold text-slate-900">
              Next steps
            </h2>
            <p className="mt-2 max-w-2xl text-slate-700">
              Roadmaps work best with a diagnostic score and a writing/speaking coach for
              band-descriptor feedback—especially if you are retaking IELTS or need a tight
              deadline for{" "}
              <span className="font-semibold text-slate-900">IELTS preparation Nepal</span>{" "}
              timelines.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact" variant="primary">
                Book a consultation
              </Button>
              <Button href="/courses" variant="outline">
                Match a course
              </Button>
              <Button href="/blog" variant="outline">
                Read IELTS articles
              </Button>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
