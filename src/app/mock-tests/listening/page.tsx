import type { Metadata } from "next";
import Link from "next/link";
import { ListeningMockClient } from "@/components/mock-tests/ListeningMockClient";
import { listeningMock1 } from "@/data/mock-tests/listening";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "IELTS Listening Mock Test",
  description:
    "Listening mock with audio players, multiple choice questions, and transcripts after submit.",
  alternates: { canonical: "/mock-tests/listening" },
  openGraph: {
    title: `IELTS Listening Mock | ${SITE_NAME}`,
    url: "/mock-tests/listening",
    type: "website",
  },
};

export default function ListeningMockPage() {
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
            <li className="font-medium text-slate-900">Listening</li>
          </ol>
        </nav>
        <h1 className="mt-6 text-3xl font-bold text-slate-900">{listeningMock1.title}</h1>
        <ListeningMockClient mock={listeningMock1} showCompleteButton={false} />
      </div>
    </div>
  );
}
