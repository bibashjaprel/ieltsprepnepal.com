import type { SpeakingMock } from "./types";

export const speakingMock1: SpeakingMock = {
  id: "speaking-1",
  title: "Speaking — Parts 1–3 (cue cards & timers)",
  parts: [
    {
      id: "s1",
      title: "Part 1 — Introduction & interview",
      durationMinutes: 5,
      prompts: [
        "Do you study or work at the moment?",
        "How do you usually prepare for important exams?",
        "Tell me about a place in your city where you like to study.",
      ],
      notes: "Answer naturally (not memorised). Aim for 20–40 seconds per answer.",
    },
    {
      id: "s2",
      title: "Part 2 — Long turn",
      durationMinutes: 3,
      prompts: [
        "Describe a skill you want to learn for your future studies or career.",
        "You should say: what the skill is, why you need it, how you would learn it, and explain how it would help you.",
      ],
      notes: "You have up to 1 minute to prepare (use the timer) and 1–2 minutes to speak.",
    },
    {
      id: "s3",
      title: "Part 3 — Discussion",
      durationMinutes: 5,
      prompts: [
        "How has English become important for higher education in your country?",
        "What are some disadvantages of studying entirely in a second language?",
        "Do you think standardised tests like IELTS are fair measures of ability?",
      ],
      notes: "Give extended answers; justify opinions with reasons and examples.",
    },
  ],
};
