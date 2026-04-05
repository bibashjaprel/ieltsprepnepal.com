import type { Metadata } from "next";
import Link from "next/link";
import { SpeakingMockClient } from "@/components/mock-tests/SpeakingMockClient";
import { speakingMock1 } from "@/data/mock-tests/speaking";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "IELTS Speaking Mock Test",
  description:
    "IELTS speaking mock: Parts 1–3 prompts, Part 2 preparation timer, and optional browser recording.",
  alternates: { canonical: "/mock-tests/speaking" },
  openGraph: {
    title: `IELTS Speaking Mock | ${SITE_NAME}`,
    url: "/mock-tests/speaking",
    type: "website",
  },
};

export default function SpeakingMockPage() {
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
            <li className="font-medium text-slate-900">Speaking</li>
          </ol>
        </nav>
        <h1 className="mt-6 text-3xl font-bold text-slate-900">{speakingMock1.title}</h1>
        <SpeakingMockClient mock={speakingMock1} showCompleteButton={false} />
      </div>
    </div>
  );
}
