import type { ListeningMock } from "./types";

/** Placeholder audio — swap `audioUrl` for your licensed IELTS-style recordings. */
const DEMO_AUDIO =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3";

export const listeningMock1: ListeningMock = {
  id: "listening-1",
  title: "Listening — Parts 1 & 2 (demo audio)",
  timeMinutes: 25,
  parts: [
    {
      id: "l1",
      title: "Part 1 — Student services (demo)",
      instructions:
        "Questions 1–5. You will hear a conversation about registering for an IELTS preparation course. Choose the correct letter, A–D.",
      audioUrl: DEMO_AUDIO,
      transcript: `Speaker A: Hi, I’m calling about the evening IELTS preparation class starting next Monday.
Speaker B: Sure — are you registering for the six-week intensive or the weekend workshop?
Speaker A: The six-week one. I work until five, so I need the 6:30 session.
Speaker B: That group meets in Room 204. There’s a placement test on day one — it’s short, about 30 minutes.
Speaker A: Do I need to bring anything?
Speaker B: Just a photo ID and a notebook. We’ll email the reading list after you pay the deposit.
Speaker A: Great. And are mock tests included?
Speaker B: Yes — one full mock every two weeks with feedback on writing tasks.`,
      questions: [
        {
          id: "l1q1",
          type: "mcq",
          text: "Which class does the caller choose?",
          options: [
            "Weekend workshop",
            "Six-week evening intensive",
            "Morning intensive",
            "Online-only course",
          ],
          correctIndex: 1,
        },
        {
          id: "l1q2",
          type: "mcq",
          text: "Where will the class take place?",
          options: ["Room 104", "Room 204", "Room 302", "Online"],
          correctIndex: 1,
        },
        {
          id: "l1q3",
          type: "mcq",
          text: "How long is the placement test?",
          options: ["10 minutes", "20 minutes", "30 minutes", "60 minutes"],
          correctIndex: 2,
        },
        {
          id: "l1q4",
          type: "mcq",
          text: "What must the caller bring on day one?",
          options: [
            "A laptop",
            "A dictionary",
            "Photo ID and a notebook",
            "A passport photo only",
          ],
          correctIndex: 2,
        },
        {
          id: "l1q5",
          type: "mcq",
          text: "How often are mock tests offered?",
          options: [
            "Every week",
            "Every two weeks",
            "Once at the end",
            "Only on request",
          ],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "l2",
      title: "Part 2 — Campus map (demo)",
      instructions:
        "Questions 6–10. You will hear a short talk about a university library layout. Choose the correct letter, A–D.",
      audioUrl: DEMO_AUDIO,
      transcript: `Welcome to Central Library. The main entrance faces east. Immediately on your left is the help desk, and straight ahead is the café. The silent study zone is on the second floor, while group study rooms are on the first floor behind the lifts. The IT suite is beside the café, and the rare books collection requires an appointment at the west wing.`,
      questions: [
        {
          id: "l2q6",
          type: "mcq",
          text: "Where is the help desk relative to the entrance?",
          options: ["On the right", "Straight ahead", "On the left", "Upstairs"],
          correctIndex: 2,
        },
        {
          id: "l2q7",
          type: "mcq",
          text: "Where is the silent study zone?",
          options: [
            "Ground floor",
            "First floor",
            "Second floor",
            "Basement",
          ],
          correctIndex: 2,
        },
        {
          id: "l2q8",
          type: "mcq",
          text: "Group study rooms are located…",
          options: [
            "Beside the café",
            "Behind the lifts on the first floor",
            "In the west wing",
            "Next to the entrance",
          ],
          correctIndex: 1,
        },
        {
          id: "l2q9",
          type: "mcq",
          text: "What is beside the café?",
          options: ["Help desk", "IT suite", "Rare books", "Lifts"],
          correctIndex: 1,
        },
        {
          id: "l2q10",
          type: "mcq",
          text: "The rare books collection is accessed…",
          options: [
            "Without booking",
            "With an appointment in the west wing",
            "Only online",
            "On the second floor",
          ],
          correctIndex: 1,
        },
      ],
    },
  ],
};
