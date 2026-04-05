export type Course = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  durationWeeks: number;
  format: "In-person" | "Online" | "Hybrid";
  level: "Beginner" | "Intermediate" | "Advanced";
  priceNpr: number;
  imageSrc: string;
  imageAlt: string;
  outcomes: string[];
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  city: string;
  bandScore: string;
  quote: string;
  avatarSrc: string;
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  datePublished: string;
  readTimeMinutes: number;
  coverSrc: string;
  coverAlt: string;
  content: string;
};
