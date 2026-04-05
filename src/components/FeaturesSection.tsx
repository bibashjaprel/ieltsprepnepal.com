import { Card } from "@/components/Card";

const features = [
  {
    title: "Speaking",
    description:
      "Fluency drills, pronunciation feedback, and realistic Part 2 practice so you sound natural—not rehearsed.",
    icon: "🎙️",
  },
  {
    title: "Writing",
    description:
      "Task 1 and Task 2 structures, timed writing, and line-by-line comments aligned to IELTS band descriptors.",
    icon: "✍️",
  },
  {
    title: "Reading",
    description:
      "Strategies for matching headings, TFNG, and summary completion—built for accuracy under time pressure.",
    icon: "📖",
  },
  {
    title: "Listening",
    description:
      "Accent exposure, note-taking drills, and distractor training for maps, forms, and multiple choice.",
    icon: "🎧",
  },
];

export function FeaturesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="features-heading">
      <div className="max-w-2xl">
        <h2 id="features-heading" className="text-3xl font-bold tracking-tight text-slate-900">
          Skills we train—like the real exam
        </h2>
        <p className="mt-3 text-lg text-slate-600">
          IELTS preparation in Nepal should be practical. Our IELTS coaching focuses on
          the four skills with weekly practice, not passive lectures.
        </p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <Card key={f.title} className="p-5">
            <div className="text-2xl" aria-hidden>
              {f.icon}
            </div>
            <h3 className="mt-3 text-lg font-semibold text-slate-900">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
