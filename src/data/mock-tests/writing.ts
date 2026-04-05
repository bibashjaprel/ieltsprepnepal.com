import type { WritingMock } from "./types";

export const writingMock1: WritingMock = {
  id: "writing-1",
  title: "Writing — Task 1 & Task 2",
  task1Minutes: 20,
  task2Minutes: 40,
  task1Title: "Task 1 — Academic (describe the information)",
  task1Prompt: `The table below shows the percentage of undergraduate students at one university who used English as the main language of study notes in three faculties (Science, Business, Law) in 2015 and 2025.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

Write at least 150 words.

| Faculty  | 2015 | 2025 |
|----------|------|------|
| Science  | 42%  | 68%  |
| Business | 55%  | 72%  |
| Law      | 38%  | 61%  |`,
  task2Title: "Task 2 — Essay",
  task2Prompt: `Some people believe that universities should teach mainly in English to prepare students for global careers. Others believe that instruction in the local language improves understanding and equity.

Discuss both views and give your own opinion.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`,
};
