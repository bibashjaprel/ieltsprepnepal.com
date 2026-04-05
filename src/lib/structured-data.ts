import type { RoadmapPhase } from "@/data/roadmap";
import type { Course } from "@/data/types";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "IELTS coaching and preparation in Nepal—speaking, writing, reading, and listening—with classes in Kathmandu and online.",
    areaServed: {
      "@type": "Country",
      name: "Nepal",
    },
    sameAs: [] as string[],
  };
}

export function courseJsonLd(course: Course) {
  const url = `${SITE_URL}/courses/${course.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    url,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    educationalLevel: course.level,
    timeRequired: `P${course.durationWeeks}W`,
    offers: {
      "@type": "Offer",
      price: course.priceNpr,
      priceCurrency: "NPR",
      url,
      availability: "https://schema.org/InStock",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: course.format === "Online" ? "online" : "mixed",
      location: {
        "@type": "Place",
        name: "Kathmandu, Nepal",
      },
    },
  };
}

export function courseListJsonLd(courses: Course[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: courses.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/courses/${c.slug}`,
      name: c.title,
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

/** HowTo schema for the public IELTS study roadmap page. */
export function ieltsRoadmapHowToJsonLd(phases: RoadmapPhase[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "IELTS preparation roadmap (Nepal): week-by-week study plan",
    description:
      "A phased IELTS study roadmap covering diagnostic, foundation skills, receptive and productive training, full mocks, and exam week—aligned with IELTS coaching Nepal learners.",
    totalTime: "P10W",
    tool: {
      "@type": "HowToTool",
      name: "IELTS practice materials & mock tests",
    },
    step: phases.map((p, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: `${p.title} (${p.durationLabel})`,
      text: `${p.summary} Checkpoints: ${p.checkpoints.join(" ")}`,
    })),
  };
}
