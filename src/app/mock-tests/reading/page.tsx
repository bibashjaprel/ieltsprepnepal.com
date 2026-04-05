import type { Metadata } from "next";
import Link from "next/link";
import { ReadingMockClient } from "@/components/mock-tests/ReadingMockClient";
import { readingMockAcademic1 } from "@/data/mock-tests/reading";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "IELTS Reading Mock Test",
  description:
    "Timed academic reading mock with True/False/Not Given and multiple choice—instant scoring.",
  alternates: { canonical: "/mock-tests/reading" },
  openGraph: {
    title: `IELTS Reading Mock | ${SITE_NAME}`,
    url: "/mock-tests/reading",
    type: "website",
  },
};

export default function ReadingMockPage() {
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
            <li className="font-medium text-slate-900">Reading</li>
          </ol>
        </nav>
        <h1 className="mt-6 text-3xl font-bold text-slate-900">{readingMockAcademic1.title}</h1>
        <ReadingMockClient mock={readingMockAcademic1} showCompleteButton={false} />
      </div>
    </div>
  );
}
