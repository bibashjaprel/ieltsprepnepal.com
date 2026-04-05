import Link from "next/link";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";

const items = [
  { href: "/mock-tests/listening", label: "Listening", desc: "Audio + MCQs" },
  { href: "/mock-tests/reading", label: "Reading", desc: "Passage + TFNG" },
  { href: "/mock-tests/writing", label: "Writing", desc: "Task 1 & 2" },
  { href: "/mock-tests/speaking", label: "Speaking", desc: "Parts 1–3" },
];

export function MockTestsSection() {
  return (
    <section
      className="border-b border-slate-200 bg-white py-16"
      aria-labelledby="mock-tests-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2
              id="mock-tests-heading"
              className="text-3xl font-bold tracking-tight text-slate-900"
            >
              Practice real IELTS mocks online
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Timed listening, reading, writing, and speaking—all in your browser. Run one
              skill at a time or take a{" "}
              <Link href="/mock-tests/full" className="font-semibold text-teal-700 underline-offset-2 hover:underline">
                full mock test
              </Link>
              .
            </p>
          </div>
          <Button href="/mock-tests" variant="primary" className="shrink-0">
            Open mock test hub
          </Button>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="group block">
              <Card className="h-full p-5 transition group-hover:border-teal-300 group-hover:shadow-sm">
                <h3 className="font-bold text-slate-900 group-hover:text-teal-800">
                  {item.label}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
