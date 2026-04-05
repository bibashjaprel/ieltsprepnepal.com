import type { Metadata } from "next";
import Link from "next/link";
import { FullMockFlow } from "@/components/mock-tests/FullMockFlow";
import { SITE_NAME } from "@/lib/site";

const title = "Full IELTS Mock Test";

export const metadata: Metadata = {
  title,
  description:
    "Run a full IELTS mock test: listening, reading, writing, and speaking in sequence with on-screen timers.",
  alternates: { canonical: "/mock-tests/full" },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description:
      "Guided full mock: listening, reading, writing, speaking—same platform, realistic flow.",
    url: "/mock-tests/full",
    type: "website",
  },
};

export default function FullMockPage() {
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <nav className="text-sm text-slate-600" aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/mock-tests" className="hover:text-slate-900">
                Mock tests
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="font-medium text-slate-900">Full mock</li>
          </ol>
        </nav>
        <h1 className="mt-6 text-3xl font-bold text-slate-900">Full IELTS mock test</h1>
        <FullMockFlow />
      </div>
    </div>
  );
}
