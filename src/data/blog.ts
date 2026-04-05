import type { BlogPost } from "./types";

export const blogPosts: BlogPost[] = [
  {
    slug: "ielts-speaking-part-2-framework-nepal",
    title: "A Simple Framework for IELTS Speaking Part 2 (That Works in Nepal)",
    excerpt:
      "Part 2 rewards clear structure—not memorized speeches. Learn a flexible note-taking approach you can use under pressure.",
    datePublished: "2026-03-12",
    readTimeMinutes: 7,
    coverSrc:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=1200&q=80",
    coverAlt: "Student speaking confidently in a study setting",
    content: `
Many test-takers in Nepal know plenty of vocabulary yet still struggle with IELTS Speaking Part 2 because they try to speak without a plan. Examiners are not scoring “interesting ideas.” They are scoring fluency, coherence, lexical resource, grammatical range, and pronunciation.

## Start with a one-minute map

When you receive the cue card, use the preparation minute to write **four anchors**: who/what, where/when, two details, and a closing reflection. This gives you a natural arc without sounding robotic.

## Speak in paragraphs, not lists

Aim for two short stories connected by a linking phrase. For example: “The first time I noticed this was…” followed by “What happened next surprised me because…” This coherence signal is exactly what band descriptors reward.

## Avoid perfectionism

If you forget a word, paraphrase and move on. Long pauses hurt your fluency score more than a simple synonym. Practice with a timer at home, then join mock interviews to build exam-day confidence.

At IELTS Prep Nepal, we drill Part 2 weekly with feedback tied to band descriptors—so you know what to fix next, not just what sounded “okay.”
    `.trim(),
  },
  {
    slug: "ielts-writing-task-2-introduction-mistakes",
    title: "5 Task 2 Introduction Mistakes That Cost Bands",
    excerpt:
      "Your introduction sets the tone. Here are the patterns that drag down task response and coherence—and how to fix them quickly.",
    datePublished: "2026-03-05",
    readTimeMinutes: 8,
    coverSrc:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&q=80",
    coverAlt: "Writing in a notebook with a pen",
    content: `
Task 2 introductions are short, but they reveal whether you understood the prompt. In our IELTS writing classes in Kathmandu, we see the same avoidable issues again and again.

## 1) Copying the question

Paraphrase the topic in your own words. Copy-pasting chunks does not demonstrate language control.

## 2) Hiding your position

For opinion prompts, make your stance clear by the end of the introduction. A vague opening often leads to a vague essay.

## 3) Too much background

You do not need a history lesson. Two crisp sentences are enough: context + plan of what follows.

## 4) Mismatched scope

If your introduction promises three ideas but your body paragraphs deliver different ones, coherence suffers.

## 5) Overly complex grammar

Clarity beats complexity. A clean sentence beats a tangled sentence with errors.

Practice introductions daily for two weeks—same timer, new prompts—and you will feel a measurable difference on exam day.
    `.trim(),
  },
  {
    slug: "ielts-listening-map-labelling-tips",
    title: "Listening Map Labelling: How to Stay Calm When the Diagram Moves Fast",
    excerpt:
      "Map and plan questions look scary, but they follow patterns. Use these steps to reduce mistakes under time pressure.",
    datePublished: "2026-02-20",
    readTimeMinutes: 6,
    coverSrc:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80",
    coverAlt: "Headphones and study notes",
    content: `
Map labelling is not a vocabulary test—it is an attention test. The audio will distract you with extra landmarks. Your job is to anchor early and track movement verbs.

## Pre-label the map in 30 seconds

Notice directions (north, left/right) and already-named locations. Predict what could be missing: entrance, bridge, gate, path.

## Listen for sequencing language

Words like “next,” “after that,” “just beyond,” and “opposite” often signal the answer order. Write abbreviations quickly; you can expand later.

## Do not fight a missed answer

If you miss one label, move on. Chasing a lost item often causes two more misses.

Pair this drill routine with weekly mock tests. In IELTS preparation programs in Nepal, consistency beats occasional “marathon” study sessions.
    `.trim(),
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllPostSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}
