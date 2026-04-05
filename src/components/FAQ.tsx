import type { FAQItem } from "@/data/types";

type FAQProps = {
  items: FAQItem[];
};

export function FAQ({ items }: FAQProps) {
  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {items.map((item) => (
        <details
          key={item.id}
          className="group px-5 py-4 first:rounded-t-2xl last:rounded-b-2xl"
        >
          <summary className="cursor-pointer list-none text-left font-semibold text-slate-900 marker:content-none">
            <span className="flex items-start justify-between gap-3">
              <span>{item.question}</span>
              <span
                className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition group-open:rotate-45"
                aria-hidden
              >
                +
              </span>
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
