import type { Metadata } from "next";
import { FlashcardsClient } from "@/components/flashcards/FlashcardsClient";

export const metadata: Metadata = {
  title: "Flashcards — IT436 Cloud Master",
  description: "Flip flashcards generated from every key term for rapid active recall.",
};

export default function FlashcardsPage() {
  return <FlashcardsClient />;
}
