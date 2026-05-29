import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getWeek, weeks } from "@/lib/content";
import { LessonView } from "@/components/lesson/LessonView";

export function generateStaticParams() {
  return weeks.map((w) => ({ week: w.slug }));
}

export async function generateMetadata(
  props: PageProps<"/week/[week]">
): Promise<Metadata> {
  const { week: slug } = await props.params;
  const week = getWeek(slug);
  if (!week) return { title: "Week not found — IT436 Cloud Master" };
  return {
    title: `Week ${week.number}: ${week.title} — IT436 Cloud Master`,
    description: week.summary,
  };
}

export default async function WeekPage(props: PageProps<"/week/[week]">) {
  const { week: slug } = await props.params;
  const week = getWeek(slug);
  if (!week) notFound();
  return <LessonView week={week} />;
}
