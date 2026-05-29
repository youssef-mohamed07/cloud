import type { Metadata } from "next";
import { DashboardClient } from "@/components/DashboardClient";

export const metadata: Metadata = {
  title: "Dashboard — IT436 Cloud Master",
  description: "Track your progress across all 8 weeks of IT436 Cloud Computing.",
};

export default function DashboardPage() {
  return <DashboardClient />;
}
