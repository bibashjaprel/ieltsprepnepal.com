"use client";

import { useMemo, useState } from "react";
import type { ReadingMock, ReadingQuestion, TfngAnswer } from "@/data/mock-tests/types";
import { TestTimer } from "@/components/mock-tests/TestTimer";
import { cn } from "@/lib/cn";

type Props = {
  mock: ReadingMock;
  onComplete?: () => void;
  showCompleteButton?: boolean;
};

function scoreReading(
  questions: ReadingQuestion[],
  answers: Record<string, string | number | undefined>,
) {
  let correct = 0;
  for (const q of questions) {
    const a = answers[q.id];
    if (q.type === "tfng" && a === q.correct) correct++;
    if (q.type === "mcq" && a === q.correctIndex) correct++;
  }
  return { correct, total: questions.length };
}

export function ReadingMockClient({
  mock,
  onComplete,
  showCompleteButton = true,
}: Props) {
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [paused, setPaused] = useState(false);

  const result = useMemo(
    () => (submitted ? scoreReading(mock.questions, answers) : null),
    [submitted, mock.questions, answers],
  );

  const durationSeconds = mock.timeMinutes * 60;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">
          Select answers, then submit. Timer mirrors a single-passage practice block.
        </p>
        <TestTimer
          durationSeconds={durationSeconds}
          paused={paused || submitted}
        />
      </div>

      <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">{mock.passageTitle}</h2>
        <div className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
          {mock.passage}
        </div>
      </article>

      <section className="space-y-8" aria-label="Questions">
        {mock.questions.map((q, idx) => (
          <fieldset
            key={q.id}
            disabled={submitted}
            className="rounded-xl border border-slate-200 bg-slate-50/80 p-4"
          >
            <legend className="mb-2 text-sm font-semibold text-slate-900">
              Question {idx + 1}
            </legend>
            <p className="text-sm text-slate-800">{q.text}</p>

            {q.type === "tfng" && (
              <div className="mt-3 flex flex-wrap gap-2">
                {(["TRUE", "FALSE", "NOT GIVEN"] as const).map((opt) => (
                  <label
                    key={opt}
                    className={cn(
                      "flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm",
                      answers[q.id] === opt
                        ? "border-teal-600 bg-teal-50"
                        : "border-slate-200 bg-white hover:border-slate-300",
                    )}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      className="accent-teal-600"
                      checked={answers[q.id] === opt}
                      onChange={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: opt }))
                      }
                    />
                    {opt}
                  </label>
                ))}
              </div>
            )}

            {q.type === "mcq" && (
              <div className="mt-3 space-y-2">
                {q.options.map((opt, i) => (
                  <label
                    key={opt}
                    className={cn(
                      "flex cursor-pointer items-start gap-2 rounded-lg border px-3 py-2 text-sm",
                      answers[q.id] === i
                        ? "border-teal-600 bg-teal-50"
                        : "border-slate-200 bg-white hover:border-slate-300",
                    )}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      className="mt-1 accent-teal-600"
                      checked={answers[q.id] === i}
                      onChange={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: i }))
                      }
                    />
                    <span>
                      {String.fromCharCode(65 + i)}. {opt}
                    </span>
                  </label>
                ))}
              </div>
            )}

            {submitted && (
              <p className="mt-3 text-xs font-medium text-slate-600">
                Correct answer:{" "}
                {q.type === "tfng"
                  ? (q as { correct: TfngAnswer }).correct
                  : String.fromCharCode(
                      65 + (q as { correctIndex: number }).correctIndex,
                    )}
              </p>
            )}
          </fieldset>
        ))}
      </section>

      {!submitted ? (
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Submit answers
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            {paused ? "Resume timer" : "Pause timer"}
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-teal-200 bg-teal-50/80 p-4">
          <p className="font-semibold text-teal-900">
            Score: {result?.correct}/{result?.total}
          </p>
          <p className="mt-1 text-sm text-teal-800">
            Review incorrect items above, then continue practising other modules.
          </p>
          {showCompleteButton && onComplete && (
            <button
              type="button"
              onClick={onComplete}
              className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Continue
            </button>
          )}
        </div>
      )}
    </div>
  );
}
