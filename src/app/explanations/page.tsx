import type { Metadata } from "next";
import { ExplanationsClient } from "@/components/practice/ExplanationsClient";

export const metadata: Metadata = {
  title: "Answer Key — IT436 Cloud Master",
  description: "All MCQ questions with correct answers and explanations for IT436 Cloud Computing.",
};

export default function ExplanationsPage() {
  return <ExplanationsClient />;
}
