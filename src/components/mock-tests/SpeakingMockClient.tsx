"use client";

import { useEffect, useRef, useState } from "react";
import type { SpeakingMock } from "@/data/mock-tests/types";
import { TestTimer } from "@/components/mock-tests/TestTimer";
import { cn } from "@/lib/cn";

type Props = {
  mock: SpeakingMock;
  onComplete?: () => void;
  showCompleteButton?: boolean;
};

export function SpeakingMockClient({
  mock,
  onComplete,
  showCompleteButton = true,
}: Props) {
  const [partIndex, setPartIndex] = useState(0);
  const [phase, setPhase] = useState<"prep" | "speak">("speak");
  const [recordSupported, setRecordSupported] = useState(false);
  const [recording, setRecording] = useState(false);
  const [recordError, setRecordError] = useState<string | null>(null);
  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const part = mock.parts[partIndex];
  const isPart2 = part.id === "s2";
  const speakSeconds = isPart2
    ? 120
    : Math.min(part.durationMinutes * 60, 600);

  useEffect(() => {
    setPhase(isPart2 ? "prep" : "speak");
  }, [partIndex, part.id, isPart2]);

  useEffect(() => {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.mediaDevices?.getUserMedia === "function"
    ) {
      setRecordSupported(true);
    }
  }, []);

  async function startRecording() {
    setRecordError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunksRef.current = [];
      const mr = new MediaRecorder(stream);
      mediaRef.current = mr;
      mr.ondataavailable = (e) => {
        if (e.data.size) chunksRef.current.push(e.data);
      };
      mr.start();
      setRecording(true);
    } catch {
      setRecordError("Microphone permission denied or unavailable.");
    }
  }

  function stopRecording() {
    const mr = mediaRef.current;
    if (!mr) return;
    mr.stop();
    mr.stream.getTracks().forEach((t) => t.stop());
    setRecording(false);
    mediaRef.current = null;
  }

  function downloadRecording() {
    const blob = new Blob(chunksRef.current, { type: "audio/webm" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ielts-speaking-part-${partIndex + 1}.webm`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {mock.parts.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPartIndex(i)}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-semibold",
              i === partIndex
                ? "bg-teal-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200",
            )}
          >
            {p.title.replace("—", "-").split("-")[0].trim()}
          </button>
        ))}
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">{part.title}</h2>
        {part.notes && (
          <p className="mt-2 text-sm text-slate-600">{part.notes}</p>
        )}

        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-800">
          {part.prompts.map((pr) => (
            <li key={pr}>{pr}</li>
          ))}
        </ul>

        <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
          {isPart2 && phase === "prep" ? (
            <>
              <p className="text-sm font-semibold text-slate-900">
                Preparation — 1 minute (make notes)
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <TestTimer
                  durationSeconds={60}
                  onExpire={() => setPhase("speak")}
                />
                <button
                  type="button"
                  onClick={() => setPhase("speak")}
                  className="text-sm font-semibold text-teal-700 hover:underline"
                >
                  Start speaking early
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-slate-900">
                {isPart2 ? "Long turn — speak for up to 2 minutes" : "Timed practice"}
              </p>
              <div className="mt-2">
                <TestTimer durationSeconds={speakSeconds} />
              </div>
            </>
          )}
        </div>

        <div className="mt-6 border-t border-slate-100 pt-4">
          <p className="text-sm font-semibold text-slate-900">Optional: record your answer</p>
          <p className="mt-1 text-xs text-slate-600">
            HTTPS or localhost. Download WebM for self-review or teacher feedback.
          </p>
          {!recordSupported && (
            <p className="mt-2 text-xs text-amber-800">Recording not supported in this browser.</p>
          )}
          {recordError && <p className="mt-2 text-xs text-red-700">{recordError}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!recordSupported || recording}
              onClick={startRecording}
              className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
            >
              Start recording
            </button>
            <button
              type="button"
              disabled={!recording}
              onClick={stopRecording}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 disabled:opacity-50"
            >
              Stop
            </button>
            <button
              type="button"
              onClick={downloadRecording}
              className="rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-900"
            >
              Download last take
            </button>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        {partIndex > 0 && (
          <button
            type="button"
            onClick={() => setPartIndex((i) => i - 1)}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold"
          >
            Previous part
          </button>
        )}
        {partIndex < mock.parts.length - 1 ? (
          <button
            type="button"
            onClick={() => setPartIndex((i) => i + 1)}
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Next part
          </button>
        ) : (
          showCompleteButton &&
          onComplete && (
            <button
              type="button"
              onClick={onComplete}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
            >
              Finish speaking mock
            </button>
          )
        )}
      </div>
    </div>
  );
}
