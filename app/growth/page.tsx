import type { Metadata } from "next";
import OnboardingForm from "@/components/OnboardingForm";
import { coreSections, growthSections } from "@/lib/onboarding";

export const metadata: Metadata = {
  title: "Growth Onboarding · Senza AI",
  description:
    "Complete the Growth onboarding form: Core questions plus lead follow-up, reminders, and reporting.",
};

export default function GrowthPage() {
  const allSections = [...coreSections, ...growthSections];

  return (
    <>
      <header className="pageHeader">
        <div className="container">
          <div className="pageHeadInner">
            <span className="eyebrow">Growth onboarding</span>
            <h1 className="pageTitle display">
              Tell us <em>everything.</em>
            </h1>
            <p className="pageLead">
              48 questions, 10 sections. Takes about 25 minutes. Covers
              inbound, outbound, reminders, and reporting.
            </p>
          </div>
        </div>
      </header>
      <OnboardingForm sections={allSections} formName="Growth" />
    </>
  );
}
