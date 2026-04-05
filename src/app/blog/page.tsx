import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { DEFAULT_KEYWORDS, SITE_NAME } from "@/lib/site";

const title = "IELTS Blog & Articles";

const description =
  "Practical IELTS articles for Nepal students—speaking frameworks, writing mistakes, listening strategies, and preparation tips for Kathmandu and online learners.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [...DEFAULT_KEYWORDS, "IELTS tips Nepal", "IELTS blog"],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/blog",
    type: "website",
  },
};

export default function BlogIndexPage() {
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            IELTS articles for Nepal students
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            SEO-friendly guides that match how Nepali learners actually prepare—focused on
            skills, not generic advice. Bookmark this page if you are researching{" "}
            <span className="font-semibold text-slate-800">IELTS coaching Nepal</span>{" "}
            and want weekly reading alongside your classes.
          </p>
        </header>

        <div className="mt-12 grid gap-10">
          {blogPosts.map((post, index) => (
            <article
              key={post.slug}
              className="grid gap-8 rounded-2xl border border-slate-200 bg-slate-50/40 p-6 md:grid-cols-3 md:items-center"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-[16/10] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 md:col-span-1"
              >
                <Image
                  src={post.coverSrc}
                  alt={post.coverAlt}
                  fill
                  className="object-cover transition hover:opacity-95"
                  sizes="(max-width: 768px) 100vw, 320px"
                  priority={index === 0}
                />
              </Link>
              <div className="md:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                  {post.datePublished} · {post.readTimeMinutes} min read
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-slate-600 leading-relaxed">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex text-sm font-semibold text-teal-700 hover:underline"
                >
                  Read article →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
