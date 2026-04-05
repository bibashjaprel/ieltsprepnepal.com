import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { DEFAULT_KEYWORDS, SITE_NAME } from "@/lib/site";

const title = "About IELTS Prep Nepal";

const description =
  "Learn about our mission to raise IELTS outcomes for Nepali students through structured coaching, mock tests, and honest feedback—in Kathmandu and online.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [...DEFAULT_KEYWORDS, "IELTS institute Nepal", "IELTS trainers Kathmandu"],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            About {SITE_NAME}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            We exist to make high-quality{" "}
            <strong className="font-semibold text-slate-800">IELTS preparation in Nepal</strong>{" "}
            practical and measurable. Whether you study in{" "}
            <strong className="font-semibold text-slate-800">Kathmandu</strong> or join online
            from other cities, you deserve coaching that respects your time and your target
            band.
          </p>
        </header>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900">Our approach</h2>
            <p className="mt-3 text-slate-700 leading-relaxed">
              IELTS rewards specific behaviors: timing, paraphrasing, coherent organization,
              and consistent accuracy. Our classes combine explicit strategy lessons with
              weekly practice that mirrors exam conditions—so you build habits, not just
              knowledge.
            </p>
            <p className="mt-4 text-slate-700 leading-relaxed">
              If you are comparing{" "}
              <span className="font-semibold text-slate-900">IELTS classes Nepal</span>{" "}
              wide options, look for programs that publish a clear weekly plan and provide
              writing and speaking feedback that references band descriptors. That is the
              standard we hold ourselves to.
            </p>
          </Card>
          <Card>
            <h2 className="text-xl font-bold text-slate-900">Who it is for</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              <li>Students applying abroad (undergraduate and postgraduate)</li>
              <li>Professionals pursuing registration or migration pathways</li>
              <li>Anyone retaking IELTS who needs a structured reset</li>
            </ul>
          </Card>
        </div>

        <section className="mt-12" aria-labelledby="values-heading">
          <h2 id="values-heading" className="text-2xl font-bold text-slate-900">
            What we care about
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              {
                t: "Clarity",
                d: "You should always know what to practice next—and why it matters for your band.",
              },
              {
                t: "Integrity",
                d: "We coach to the real exam, not shortcuts that break down on test day.",
              },
              {
                t: "Momentum",
                d: "Weekly milestones beat occasional marathon study sessions.",
              },
            ].map((x) => (
              <Card key={x.t}>
                <h3 className="font-semibold text-slate-900">{x.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{x.d}</p>
              </Card>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl border border-teal-200 bg-teal-50/60 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Talk to our team</h2>
            <p className="mt-1 text-sm text-slate-700">
              Share your goal band and timeline—we will suggest a realistic plan.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" variant="primary">
              Contact
            </Button>
            <Button href="/courses" variant="outline">
              View courses
            </Button>
          </div>
        </div>

        <p className="mt-10 text-sm text-slate-600">
          Read more:{" "}
          <Link href="/blog" className="font-semibold text-teal-700 underline-offset-2 hover:underline">
            IELTS articles for Nepal students
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
