import type { Metadata } from "next";
import Link from "next/link";
import { WritingMockClient } from "@/components/mock-tests/WritingMockClient";
import { writingMock1 } from "@/data/mock-tests/writing";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "IELTS Writing Mock Test",
  description:
    "IELTS writing mock: Task 1 and Task 2 with combined timer, word counts, and submission checklist.",
  alternates: { canonical: "/mock-tests/writing" },
  openGraph: {
    title: `IELTS Writing Mock | ${SITE_NAME}`,
    url: "/mock-tests/writing",
    type: "website",
  },
};

export default function WritingMockPage() {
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
            <li className="font-medium text-slate-900">Writing</li>
          </ol>
        </nav>
        <h1 className="mt-6 text-3xl font-bold text-slate-900">{writingMock1.title}</h1>
        <WritingMockClient mock={writingMock1} showCompleteButton={false} />
      </div>
    </div>
  );
}
