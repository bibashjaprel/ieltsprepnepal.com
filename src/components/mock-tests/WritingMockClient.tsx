"use client";

import { useMemo, useState } from "react";
import type { WritingMock } from "@/data/mock-tests/types";
import { TestTimer } from "@/components/mock-tests/TestTimer";

type Props = {
  mock: WritingMock;
  onComplete?: () => void;
  showCompleteButton?: boolean;
};

function countWords(s: string) {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

export function WritingMockClient({
  mock,
  onComplete,
  showCompleteButton = true,
}: Props) {
  const totalMinutes = mock.task1Minutes + mock.task2Minutes;
  const [task1, setTask1] = useState("");
  const [task2, setTask2] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [paused, setPaused] = useState(false);

  const w1 = useMemo(() => countWords(task1), [task1]);
  const w2 = useMemo(() => countWords(task2), [task2]);

  const durationSeconds = totalMinutes * 60;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">
          Task 1 first, then Task 2. Answers stay in your browser until you clear them.
        </p>
        <TestTimer
          durationSeconds={durationSeconds}
          paused={paused || submitted}
        />
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-slate-900">{mock.task1Title}</h2>
        <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700">
          {mock.task1Prompt}
        </pre>
        <label className="mt-4 block text-sm font-semibold text-slate-800" htmlFor="t1">
          Your response (min. 150 words)
        </label>
        <textarea
          id="t1"
          disabled={submitted}
          value={task1}
          onChange={(e) => setTask1(e.target.value)}
          rows={10}
          className="mt-2 w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
        />
        <p className="mt-1 text-xs text-slate-500">Words: {w1}</p>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-slate-900">{mock.task2Title}</h2>
        <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
          {mock.task2Prompt}
        </p>
        <label className="mt-4 block text-sm font-semibold text-slate-800" htmlFor="t2">
          Your response (min. 250 words)
        </label>
        <textarea
          id="t2"
          disabled={submitted}
          value={task2}
          onChange={(e) => setTask2(e.target.value)}
          rows={14}
          className="mt-2 w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
        />
        <p className="mt-1 text-xs text-slate-500">Words: {w2}</p>
      </section>

      {!submitted ? (
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Submit (finish writing)
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800"
          >
            {paused ? "Resume timer" : "Pause timer"}
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-teal-200 bg-teal-50/80 p-4">
          <p className="font-semibold text-teal-900">Writing saved locally in this session.</p>
          <p className="mt-1 text-sm text-teal-800">
            For band scores, submit to a teacher or add an AI review integration. Self-check:
            Task 1 ≥150 words ({w1}), Task 2 ≥250 words ({w2}).
          </p>
          {showCompleteButton && onComplete && (
            <button
              type="button"
              onClick={onComplete}
              className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Continue
            </button>
          )}
        </div>
      )}
    </div>
  );
}
