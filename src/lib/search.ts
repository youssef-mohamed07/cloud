import { weeks } from "./content";

export interface SearchResult {
  type: "Week" | "Topic" | "Term";
  title: string;
  subtitle: string;
  href: string;
  weekNumber: number;
  keywords: string;
}

/** Flattened, searchable index of weeks, topics, and terms. */
export const searchIndex: SearchResult[] = weeks.flatMap((week) => {
  const weekEntry: SearchResult = {
    type: "Week",
    title: `Week ${week.number}: ${week.title}`,
    subtitle: week.summary,
    href: `/week/${week.slug}`,
    weekNumber: week.number,
    keywords: `${week.title} ${week.summary}`.toLowerCase(),
  };

  const topicEntries: SearchResult[] = week.topics.map((topic) => ({
    type: "Topic",
    title: topic.title,
    subtitle: `Week ${week.number} · ${week.title}`,
    href: `/week/${week.slug}#${topic.id}`,
    weekNumber: week.number,
    keywords: `${topic.title} ${(topic.points ?? []).join(" ")} ${
      topic.concept?.english ?? ""
    }`.toLowerCase(),
  }));

  const termEntries: SearchResult[] = week.topics.flatMap((topic) =>
    (topic.terms ?? []).map((t) => ({
      type: "Term" as const,
      title: t.term,
      subtitle: t.meaning,
      href: `/week/${week.slug}#${topic.id}`,
      weekNumber: week.number,
      keywords: `${t.term} ${t.meaning} ${t.example}`.toLowerCase(),
    }))
  );

  return [weekEntry, ...topicEntries, ...termEntries];
});

export function searchAll(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  return searchIndex
    .map((entry) => {
      const haystack = `${entry.title.toLowerCase()} ${entry.keywords}`;
      let score = 0;
      for (const t of terms) {
        if (!haystack.includes(t)) return null;
        if (entry.title.toLowerCase().includes(t)) score += 3;
        else score += 1;
      }
      // Prefer terms/topics over whole weeks for specific queries
      if (entry.type === "Term") score += 1;
      return { entry, score };
    })
    .filter((x): x is { entry: SearchResult; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 24)
    .map((x) => x.entry);
}
