import type { Metadata } from "next";
import OnboardingForm from "@/components/OnboardingForm";
import { coreSections } from "@/lib/onboarding";

export const metadata: Metadata = {
  title: "Core Onboarding · Senza AI",
  description:
    "Complete the Core onboarding form so we can build your AI voice agent.",
};

export default function CorePage() {
  return (
    <>
      <header className="pageHeader">
        <div className="container">
          <div className="pageHeadInner">
            <span className="eyebrow">Core onboarding</span>
            <h1 className="pageTitle display">
              Tell us about <br />
              your <em>business.</em>
            </h1>
            <p className="pageLead">
              34 questions, 7 sections. Takes about 15 minutes. Your answers go
              straight to our build team.
            </p>
          </div>
        </div>
      </header>
      <OnboardingForm sections={coreSections} formName="Core" />
    </>
  );
}
