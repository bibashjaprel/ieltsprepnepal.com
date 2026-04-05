import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const footerLinks = {
  learn: [
    { href: "/courses", label: "Courses" },
    { href: "/mock-tests", label: "Mock tests" },
    { href: "/roadmap", label: "IELTS roadmap" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
  ],
  company: [
    { href: "/contact", label: "Contact" },
    { href: "/courses", label: "Enroll" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-slate-900">{SITE_NAME}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              IELTS coaching in Nepal with small groups, mock tests, and feedback
              mapped to band descriptors—online and in Kathmandu.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
            </p>
          </div>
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
            <p className="mt-4 text-xs text-slate-500">
              <span className="font-medium text-slate-700">Website:</span>{" "}
              <a href={SITE_URL} className="underline-offset-2 hover:underline">
                {SITE_URL.replace(/^https?:\/\//, "")}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
