import { weeks } from "./content";
import type { Flashcard } from "./types";

/** Build flashcards from every term across all weeks. */
export const flashcards: Flashcard[] = weeks.flatMap((week) =>
  week.topics.flatMap((topic) =>
    (topic.terms ?? []).map((t) => ({
      id: `${week.slug}-${topic.id}-${t.term}`,
      week: week.number,
      front: t.term,
      back: `${t.meaning}\n\nExample: ${t.example}`,
    }))
  )
);

export function flashcardsForWeek(weekNumber: number | "all"): Flashcard[] {
  if (weekNumber === "all") return flashcards;
  return flashcards.filter((c) => c.week === weekNumber);
}
