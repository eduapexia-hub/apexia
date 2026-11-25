import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import OnboardingWizard from "@/components/OnboardingWizard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Choose Your Target Exams — Apexia",
  description: "Tell Apexia which West Bengal government exams you are preparing for. Your dashboard, deadlines and alerts personalise around your dream exams.",
};

export default function OnboardingPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-xl px-4 pt-8 pb-16">
        <OnboardingWizard />
      </main>
      <BottomNav />
    </>
  );
}
