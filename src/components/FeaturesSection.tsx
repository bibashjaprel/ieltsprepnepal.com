import { Card } from "@/components/Card";

const features = [
  {
    title: "Speaking",
    description:
      "Fluency drills, pronunciation feedback, and real Part 2 simulations so you sound natural—not memorized.",
    icon: "🎙️",
  },
  {
    title: "Writing",
    description:
      "Clear Task 1 & 2 structures, timed practice, and detailed feedback based on official IELTS band descriptors.",
    icon: "✍️",
  },
  {
    title: "Reading",
    description:
      "Proven strategies for headings, TFNG, and summaries—built for speed and accuracy under exam pressure.",
    icon: "📖",
  },
  {
    title: "Listening",
    description:
      "Accent training, smart note-taking, and distractor awareness for maps, forms, and MCQs.",
    icon: "🎧",
  },
];

export function FeaturesSection() {
  return (
    <section
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
      aria-labelledby="features-heading"
    >
      {/* Header */}
      <div className="max-w-2xl">
        <h2
          id="features-heading"
          className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
        >
          Train for IELTS like it’s the real exam
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Practical IELTS preparation in Nepal. Focus on all four skills with
          structured weekly practice—not passive lectures.
        </p>
      </div>

      {/* Features Grid */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Card
            key={feature.title}
            className="p-6 transition-all duration-200 hover:shadow-lg hover:-translate-y-1"
          >
            <div
              className="text-3xl"
              role="img"
              aria-label={`${feature.title} icon`}
            >
              {feature.icon}
            </div>

            <h3 className="mt-4 text-lg font-semibold text-slate-900">
              {feature.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {feature.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
