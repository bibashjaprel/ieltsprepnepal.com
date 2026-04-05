"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type TestTimerProps = {
  durationSeconds: number;
  onExpire?: () => void;
  className?: string;
  paused?: boolean;
};

function format(mm: number, ss: number) {
  return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
}

export function TestTimer({
  durationSeconds,
  onExpire,
  className,
  paused = false,
}: TestTimerProps) {
  const [left, setLeft] = useState(durationSeconds);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    setLeft(durationSeconds);
    setExpired(false);
  }, [durationSeconds]);

  useEffect(() => {
    if (paused || expired) return;
    const t = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          setExpired(true);
          onExpire?.();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [paused, expired, onExpire]);

  const mm = Math.floor(left / 60);
  const ss = left % 60;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold tabular-nums",
        expired
          ? "border-red-200 bg-red-50 text-red-800"
          : left <= 120
            ? "border-amber-300 bg-amber-50 text-amber-900"
            : "border-slate-200 bg-white text-slate-900",
        className,
      )}
      role="timer"
      aria-live="polite"
    >
      <span className="text-xs font-semibold uppercase text-slate-500">Time</span>
      <span>{format(mm, ss)}</span>
      {expired && <span className="text-xs font-bold uppercase text-red-700">Time up</span>}
    </div>
  );
}
