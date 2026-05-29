import type { Metadata } from "next";
import { PracticeClient } from "@/components/practice/PracticeClient";

export const metadata: Metadata = {
  title: "MCQ Practice — IT436 Cloud Master",
  description: "Practice exam-style multiple-choice questions with instant feedback.",
};

export default function PracticePage() {
  return <PracticeClient />;
}
