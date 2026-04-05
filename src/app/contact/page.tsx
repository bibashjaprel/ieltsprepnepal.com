import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Card } from "@/components/Card";
import { DEFAULT_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/site";

const title = "Contact IELTS Prep Nepal";

const description =
  "Contact IELTS Prep Nepal for course advice, batch schedules, and questions about IELTS coaching in Kathmandu or online across Nepal.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [...DEFAULT_KEYWORDS, "contact IELTS Nepal", "IELTS inquiry Kathmandu"],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="border-b border-slate-200 bg-gradient-to-b from-teal-50/50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">Contact</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Tell us your target band, module (Academic/General Training), and city. We will
            respond with course options for{" "}
            <span className="font-semibold text-slate-800">IELTS preparation Nepal</span>{" "}
            learners—whether you want in-person support in{" "}
            <span className="font-semibold text-slate-800">Kathmandu</span> or online
            sessions.
          </p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
          <Card>
            <h2 className="text-lg font-semibold text-slate-900">Send a message</h2>
            <p className="mt-2 text-sm text-slate-600">
              This MVP validates the idea with a production-grade form UX. Wire the submit
              action to your email provider or CRM when you are ready.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Card>
          <aside className="space-y-6">
            <Card>
              <h2 className="text-lg font-semibold text-slate-900">Visit &amp; hours</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                <strong className="text-slate-900">Kathmandu studio (example):</strong>
                <br />
                Thamel / Lazimpat area — exact pin shared after booking.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                <strong className="text-slate-900">Hours:</strong> Sun–Fri, 10:00–18:00 NPT
                (online slots available)
              </p>
            </Card>
            <Card>
              <h2 className="text-lg font-semibold text-slate-900">Website</h2>
              <p className="mt-2 text-sm text-slate-700">
                <a
                  href={SITE_URL}
                  className="font-semibold text-teal-700 underline-offset-2 hover:underline"
                >
                  {SITE_URL.replace(/^https?:\/\//, "")}
                </a>
              </p>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
