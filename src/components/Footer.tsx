import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Button } from "@/components/Button";

const footerLinks = {
  learn: [
    { href: "/courses", label: "Courses" },
    { href: "/mock-tests", label: "Mock tests" },
    { href: "/roadmap", label: "IELTS roadmap" },
    { href: "/blog", label: "Blog" },
  ],
  company: [
    { href: "/contact", label: "Contact" },
    { href: "/courses", label: "Enroll now" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">

        {/* 🔥 CTA Section */}
        <div className="mb-12 rounded-2xl border border-teal-100 bg-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Ready to improve your IELTS score?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Start a free mock test or get expert feedback today.
            </p>
          </div>

          <Button href="/mock-tests/full" variant="primary" className="px-6">
            Start Free Mock →
          </Button>
        </div>

        {/* Main Grid */}
        <div className="grid gap-10 md:grid-cols-3">

          {/* Brand */}
          <div>
            <p className="text-sm font-semibold text-slate-900">{SITE_NAME}</p>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              IELTS coaching in Nepal with practical mock tests, real exam strategies,
              and band-focused feedback—online and in Kathmandu.
            </p>

            {/* Trust Signals */}
            <div className="mt-4 text-xs text-slate-500 space-y-1">
              <p>✔ Designed for Nepali students</p>
              <p>✔ Real exam simulation</p>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
            </p>
          </div>

          {/* Learn */}
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Learn</h2>
            <ul className="mt-3 space-y-2">
              {footerLinks.learn.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-slate-600 hover:text-slate-900"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Connect</h2>
            <ul className="mt-3 space-y-2">
              {footerLinks.company.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-slate-600 hover:text-slate-900"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Website */}
            <p className="mt-4 text-xs text-slate-500">
              <span className="font-medium text-slate-700">Website:</span>{" "}
              <a
                href={SITE_URL}
                className="underline-offset-2 hover:underline"
              >
                {SITE_URL.replace(/^https?:\/\//, "")}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
