import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogContent } from "@/components/BlogContent";
import { JsonLd } from "@/components/JsonLd";
import { getAllPostSlugs, getPostBySlug } from "@/data/blog";
import { DEFAULT_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Article not found" };
  }
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    keywords: [...DEFAULT_KEYWORDS, "IELTS tips", "IELTS Nepal"],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${post.title} | ${SITE_NAME}`,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: post.datePublished,
      images: [{ url: post.coverSrc, alt: post.coverAlt }],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.datePublished,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    image: [post.coverSrc],
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <article className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
          <nav className="text-sm text-slate-600" aria-label="Breadcrumb">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/" className="hover:text-slate-900">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/blog" className="hover:text-slate-900">
                  Blog
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="font-medium text-slate-900 line-clamp-1">{post.title}</li>
            </ol>
          </nav>

          <header className="mt-8">
            <p className="text-sm font-semibold text-teal-700">
              {post.datePublished} · {post.readTimeMinutes} min read
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">{post.excerpt}</p>
          </header>

          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <Image
              src={post.coverSrc}
              alt={post.coverAlt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <div className="mt-10">
            <BlogContent content={post.content} />
          </div>

          <footer className="mt-12 border-t border-slate-200 pt-8">
            <p className="text-sm text-slate-600">
              Ready to practice with feedback? Explore{" "}
              <Link href="/courses" className="font-semibold text-teal-700 hover:underline">
                IELTS courses
              </Link>{" "}
              or{" "}
              <Link href="/contact" className="font-semibold text-teal-700 hover:underline">
                contact us
              </Link>
              .
            </p>
          </footer>
        </div>
      </article>
    </>
  );
}
