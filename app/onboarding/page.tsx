import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import OnboardingWizard from "@/components/OnboardingWizard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Choose Your Target Exams — Apexia",
  description: "Tell Apexia which West Bengal government exams you are preparing for. Your dashboard and target-exam views personalise around your choices; alert delivery is not guaranteed.",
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
