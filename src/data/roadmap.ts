export type RoadmapResource = {
  label: string;
  href: string;
};

export type RoadmapPhase = {
  id: string;
  step: number;
  title: string;
  durationLabel: string;
  summary: string;
  focusAreas: string[];
  checkpoints: string[];
  resources?: RoadmapResource[];
};

/**
 * Full-stack *study* roadmap (frontend content) for Academic & General Training.
 * Durations assume ~6–10 hours/week; adjust with a coach based on diagnostic results.
 */
export const ieltsRoadmapPhases: RoadmapPhase[] = [
  {
    id: "diagnostic",
    step: 1,
    title: "Diagnostic & target band",
    durationLabel: "Week 1",
    summary:
      "Establish a realistic baseline and exam timeline. Know which module you need (Academic vs General Training) and your weakest skills before you drill randomly.",
    focusAreas: ["Full diagnostic or official sample", "Score goals by skill", "Calendar & study hours"],
    checkpoints: [
      "You have a target band and exam date (or a test window).",
      "You know your lowest two skills and why (accuracy vs timing vs strategy).",
      "You have a weekly schedule you can actually keep.",
    ],
    resources: [
      { label: "Contact for a study plan", href: "/contact" },
    ],
  },
  {
    id: "foundation",
    step: 2,
    title: "Foundation: tasks, timing, and vocabulary systems",
    durationLabel: "Weeks 2–3",
    summary:
      "Learn what each section measures—not general English. Build a vocabulary notebook by topic (education, health, environment) and practice paraphrasing daily.",
    focusAreas: ["Task types overview", "Time budgets per section", "Topic vocabulary + collocations"],
    checkpoints: [
      "You can name each task type you will face in all four papers.",
      "You can complete a section without running out of time (even if imperfect).",
      "You have a repeatable note-taking system for listening.",
    ],
    resources: [
      { label: "Reading & listening course", href: "/courses/reading-listening-mastery" },
      { label: "Blog: listening map labelling", href: "/blog/ielts-listening-map-labelling-tips" },
    ],
  },
  {
    id: "receptive",
    step: 3,
    title: "Receptive skills: reading & listening accuracy",
    durationLabel: "Weeks 4–5",
    summary:
      "Train selection skills: True/False/Not Given, matching headings, and listening distractors. Prioritize accuracy first—then push speed with timed sets.",
    focusAreas: ["TFNG decision rules", "Skim/scan discipline", "Listening signpost words"],
    checkpoints: [
      "You rarely miss questions due to ‘not reading the instruction’.",
      "You can justify TFNG answers with evidence from the passage.",
      "You recover quickly after a missed listening answer.",
    ],
    resources: [
      { label: "Reading & listening course", href: "/courses/reading-listening-mastery" },
    ],
  },
  {
    id: "productive",
    step: 4,
    title: "Productive skills: speaking & writing under pressure",
    durationLabel: "Weeks 6–7",
    summary:
      "Speaking: structured Part 2 turns and natural fillers. Writing: Task response, coherence, and grammar control—edited under time constraints.",
    focusAreas: ["Part 2 framework", "Task 2 essay structure", "Self-editing checklist"],
    checkpoints: [
      "You can complete Task 2 in 40 minutes with a clear position.",
      "You can do a 2-minute Part 2 without long silences.",
      "You track recurring grammar errors and fix them in revision.",
    ],
    resources: [
      { label: "Speaking & writing intensive", href: "/courses/speaking-writing-intensive" },
      { label: "Blog: Speaking Part 2", href: "/blog/ielts-speaking-part-2-framework-nepal" },
      { label: "Blog: Task 2 intros", href: "/blog/ielts-writing-task-2-introduction-mistakes" },
    ],
  },
  {
    id: "integration",
    step: 5,
    title: "Integration: full mocks & error logs",
    durationLabel: "Weeks 8–9",
    summary:
      "Weekly full mocks under exam conditions. Keep an error log: why you missed items, not just the correct answer. Shift time to your weakest paper.",
    focusAreas: ["Full mock tests", "Error log & patterns", "Weak-area blocks"],
    checkpoints: [
      "At least two full mocks completed with review notes.",
      "You can predict your common failure modes (panic, timing, overthinking).",
      "Your weekly plan targets one measurable improvement per skill.",
    ],
    resources: [
      { label: "Complete bootcamp", href: "/courses/ielts-complete-bootcamp" },
    ],
  },
  {
    id: "exam-week",
    step: 6,
    title: "Exam week: performance, sleep, and mindset",
    durationLabel: "Final week",
    summary:
      "Reduce new content. Light review, warm-up drills, and logistics: ID, route, timing. Prioritize sleep and clarity over cramming.",
    focusAreas: ["Light review only", "Speaking warm-ups", "Logistics checklist"],
    checkpoints: [
      "You know exam day flow and arrival time.",
      "You have two short warm-up routines (listening + speaking).",
      "You accept that perfection is not the goal—consistency is.",
    ],
    resources: [
      { label: "Contact for last-week guidance", href: "/contact" },
    ],
  },
];

export const roadmapOverview = {
  title: "IELTS preparation roadmap",
  subtitle:
    "A practical, week-by-week path for Nepal-based learners preparing for Academic or General Training—online or in Kathmandu.",
  estimatedWeeks: "8–10",
  weeklyHours: "6–10",
};
