"use client";

import { useMemo, useState } from "react";
import type { ListeningMock } from "@/data/mock-tests/types";
import { TestTimer } from "@/components/mock-tests/TestTimer";
import { cn } from "@/lib/cn";

type Props = {
  mock: ListeningMock;
  onComplete?: () => void;
  showCompleteButton?: boolean;
};

export function ListeningMockClient({
  mock,
  onComplete,
  showCompleteButton = true,
}: Props) {
  const flatQuestions = useMemo(
    () => mock.parts.flatMap((p) => p.questions.map((q) => ({ partId: p.id, q }))),
    [mock.parts],
  );

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  const score = useMemo(() => {
    if (!submitted) return null;
    let correct = 0;
    for (const { q } of flatQuestions) {
      if (answers[q.id] === q.correctIndex) correct++;
    }
    return { correct, total: flatQuestions.length };
  }, [submitted, flatQuestions, answers]);

  const durationSeconds = mock.timeMinutes * 60;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">
          Play each audio once or twice for practice. Replace demo MP3 with real test audio in production.
        </p>
        <TestTimer
          durationSeconds={durationSeconds}
          paused={paused || submitted}
        />
      </div>

      {mock.parts.map((part) => (
        <section
          key={part.id}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <h2 className="text-base font-bold text-slate-900">{part.title}</h2>
          <p className="mt-2 text-sm text-slate-600">{part.instructions}</p>

          <div className="mt-4">
            <audio controls className="w-full max-w-md" preload="metadata">
              <source src={part.audioUrl} type="audio/mpeg" />
              Your browser does not support audio.
            </audio>
          </div>

          <div className="mt-6 space-y-4">
            {part.questions.map((q, idx) => (
              <fieldset
                key={q.id}
                disabled={submitted}
                className="rounded-lg border border-slate-100 bg-slate-50/80 p-3"
              >
                <legend className="text-sm font-semibold text-slate-900">
                  Q{idx + 1}
                </legend>
                <p className="mt-1 text-sm text-slate-800">{q.text}</p>
                <div className="mt-2 space-y-2">
                  {q.options.map((opt, i) => (
                    <label
                      key={opt}
                      className={cn(
                        "flex cursor-pointer items-start gap-2 rounded-lg border px-3 py-2 text-sm",
                        answers[q.id] === i
                          ? "border-teal-600 bg-teal-50"
                          : "border-slate-200 bg-white",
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
                {submitted && (
                  <p className="mt-2 text-xs text-slate-600">
                    Answer: {String.fromCharCode(65 + q.correctIndex)}
                  </p>
                )}
              </fieldset>
            ))}
          </div>

          {submitted && (
            <details className="mt-4 rounded-lg border border-slate-200 bg-white p-3 text-sm">
              <summary className="cursor-pointer font-semibold text-slate-800">
                Show transcript (review)
              </summary>
              <p className="mt-2 whitespace-pre-wrap text-slate-700">{part.transcript}</p>
            </details>
          )}
        </section>
      ))}

      <div className="flex flex-wrap items-center gap-3">
        {!submitted ? (
          <>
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
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800"
            >
              {paused ? "Resume timer" : "Pause timer"}
            </button>
            <button
              type="button"
              onClick={() => setShowTranscript((s) => !s)}
              className="text-sm font-semibold text-teal-700 hover:underline"
            >
              {showTranscript ? "Hide" : "Show"} all transcripts (practice mode)
            </button>
          </>
        ) : (
          <div className="w-full rounded-xl border border-teal-200 bg-teal-50/80 p-4">
            <p className="font-semibold text-teal-900">
              Score: {score?.correct}/{score?.total}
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

      {showTranscript && !submitted && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950">
          <p className="font-semibold">Practice mode — transcripts visible</p>
          {mock.parts.map((p) => (
            <details key={p.id} className="mt-2">
              <summary className="cursor-pointer">{p.title}</summary>
              <p className="mt-2 whitespace-pre-wrap">{p.transcript}</p>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
