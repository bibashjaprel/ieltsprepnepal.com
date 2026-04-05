import type { Course } from "./types";

export const courses: Course[] = [
  {
    slug: "ielts-complete-bootcamp",
    title: "IELTS Complete Bootcamp",
    summary:
      "Full-skill preparation for Academic and General Training with weekly mock tests.",
    description:
      "Our flagship IELTS preparation course in Nepal combines structured lessons, timed practice, and personalized feedback. Ideal for students in Kathmandu and across Nepal who want a clear path from diagnostic to exam day. You will build confidence in speaking with live sessions, sharpen writing with band-descriptor coaching, and develop reading and listening strategies used by high scorers.",
    durationWeeks: 8,
    format: "Hybrid",
    level: "Intermediate",
    priceNpr: 18500,
    imageSrc:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
    imageAlt: "Students studying together in a bright classroom",
    outcomes: [
      "Understand IELTS task types and timing for all four skills",
      "Receive writing feedback mapped to band descriptors",
      "Practice speaking with structured mock interviews",
      "Complete full mock tests with score estimates",
    ],
  },
  {
    slug: "speaking-writing-intensive",
    title: "Speaking & Writing Intensive",
    summary:
      "Targeted coaching for productive skills with detailed feedback every week.",
    description:
      "Many Nepali test-takers need focused support on speaking fluency and writing task achievement. This intensive IELTS coaching program emphasizes pronunciation, coherence, lexical resource, and grammar—plus Task 1 and Task 2 structures that examiners reward. Small groups keep feedback personal and actionable.",
    durationWeeks: 6,
    format: "Online",
    level: "Intermediate",
    priceNpr: 14500,
    imageSrc:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
    imageAlt: "Person presenting ideas in a discussion",
    outcomes: [
      "Build a repeatable framework for Part 2 long turns",
      "Improve coherence with linking and paragraphing",
      "Master Task 1 overview statements and comparisons",
      "Submit weekly essays with line-by-line comments",
    ],
  },
  {
    slug: "reading-listening-mastery",
    title: "Reading & Listening Mastery",
    summary:
      "Strategic drills for accuracy, pacing, and vocabulary under exam conditions.",
    description:
      "This course helps you move beyond “understanding the passage” to selecting correct answers quickly. You will practice matching headings, summary completion, and map labeling with techniques designed for IELTS—not general English. Listening sessions include accents and distractors common in the real test.",
    durationWeeks: 4,
    format: "In-person",
    level: "Beginner",
    priceNpr: 9800,
    imageSrc:
      "https://images.unsplash.com/photo-1503676260728-1c00da094c0f?w=800&q=80",
    imageAlt: "Open books and notes on a desk",
    outcomes: [
      "Apply skimming and scanning without losing accuracy",
      "Handle True/False/Not Given with a clear decision process",
      "Decode paraphrasing in listening extracts",
      "Build a vocabulary notebook for recurring topics",
    ],
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export function getAllCourseSlugs(): string[] {
  return courses.map((c) => c.slug);
}
