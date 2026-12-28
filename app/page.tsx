import Link from "next/link";

export default function Home() {
  return (
    <>
      <header className="pageHeader">
        <div className="container">
          <div className="pageHeadInner">
            <span className="eyebrow">Onboarding</span>
            <h1 className="pageTitle display">
              Let&rsquo;s build your <br />
              <em>voice agent.</em>
            </h1>
            <p className="pageLead">
              Pick the form that matches your plan. Everything you share here
              goes straight to our build team.
            </p>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))",
              gap: "1px",
              background: "var(--line)",
              border: "1px solid var(--line)",
            }}
          >
            <div
              style={{
                background: "var(--bg)",
                padding: "clamp(2rem, 4vw, 3.5rem)",
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
              }}
            >
              <span className="eyebrow">Plan 1</span>
              <h2
                className="display"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3.2rem)",
                  fontWeight: 300,
                }}
              >
                Core
              </h2>
              <p
                style={{
                  color: "var(--muted)",
                  maxWidth: "36ch",
                  lineHeight: 1.6,
                }}
              >
                34 questions covering your business, phone setup, services,
                hours, callers, voice design, and alerts. Everything we need for
                a standard inbound agent.
              </p>
              <Link
                href="/core"
                className="btn btn--primary"
                style={{ alignSelf: "flex-start", marginTop: "auto" }}
              >
                Start Core form
                <span className="arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </div>

            <div
              style={{
                background: "var(--bg)",
                padding: "clamp(2rem, 4vw, 3.5rem)",
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
              }}
            >
              <span className="eyebrow">Plan 2</span>
              <h2
                className="display"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3.2rem)",
                  fontWeight: 300,
                }}
              >
                Growth
              </h2>
              <p
                style={{
                  color: "var(--muted)",
                  maxWidth: "36ch",
                  lineHeight: 1.6,
                }}
              >
                All 34 Core questions plus 14 more on lead follow-up,
                appointment reminders, and monthly reporting. For businesses
                ready to grow outbound.
              </p>
              <Link
                href="/growth"
                className="btn btn--primary"
                style={{ alignSelf: "flex-start", marginTop: "auto" }}
              >
                Start Growth form
                <span className="arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
