"use client";

import { useState } from "react";
import { ListeningMockClient } from "@/components/mock-tests/ListeningMockClient";
import { ReadingMockClient } from "@/components/mock-tests/ReadingMockClient";
import { SpeakingMockClient } from "@/components/mock-tests/SpeakingMockClient";
import { WritingMockClient } from "@/components/mock-tests/WritingMockClient";
import { listeningMock1 } from "@/data/mock-tests/listening";
import { readingMockAcademic1 } from "@/data/mock-tests/reading";
import { speakingMock1 } from "@/data/mock-tests/speaking";
import { writingMock1 } from "@/data/mock-tests/writing";

type FlowStep = "intro" | "listening" | "reading" | "writing" | "speaking" | "done";

export function FullMockFlow() {
  const [step, setStep] = useState<FlowStep>("intro");

  if (step === "intro") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">Full mock — guided order</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          This session follows the real IELTS paper order: Listening → Reading → Writing →
          Speaking. Each section uses the same content as the individual mock pages. Take
          breaks between sections if you need—this browser session does not save progress
          between steps yet.
        </p>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-slate-700">
          <li>Listening (timed)</li>
          <li>Reading (timed)</li>
          <li>Writing (timed)</li>
          <li>Speaking (timers + optional recording)</li>
        </ol>
        <button
          type="button"
          onClick={() => setStep("listening")}
          className="mt-6 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
        >
          Start listening
        </button>
      </div>
    );
  }

  if (step === "listening") {
    return (
      <div>
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-teal-800">
          Step 1 of 4 — Listening
        </p>
        <ListeningMockClient
          mock={listeningMock1}
          onComplete={() => setStep("reading")}
          showCompleteButton
        />
      </div>
    );
  }

  if (step === "reading") {
    return (
      <div>
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-teal-800">
          Step 2 of 4 — Reading
        </p>
        <ReadingMockClient
          mock={readingMockAcademic1}
          onComplete={() => setStep("writing")}
          showCompleteButton
        />
      </div>
    );
  }

  if (step === "writing") {
    return (
      <div>
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-teal-800">
          Step 3 of 4 — Writing
        </p>
        <WritingMockClient
          mock={writingMock1}
          onComplete={() => setStep("speaking")}
          showCompleteButton
        />
      </div>
    );
  }

  if (step === "speaking") {
    return (
      <div>
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-teal-800">
          Step 4 of 4 — Speaking
        </p>
        <SpeakingMockClient
          mock={speakingMock1}
          onComplete={() => setStep("done")}
          showCompleteButton
        />
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-teal-200 bg-teal-50/80 p-6 text-center">
      <h2 className="text-xl font-bold text-teal-950">Mock complete</h2>
      <p className="mt-2 text-sm text-teal-900">
        Strong work. Review weak areas and repeat individual sections anytime.
      </p>
      <button
        type="button"
        onClick={() => setStep("intro")}
        className="mt-6 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
      >
        Run again from start
      </button>
    </div>
  );
}
