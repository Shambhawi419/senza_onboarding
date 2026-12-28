import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Onboarding · Senza AI",
  description:
    "Complete your Senza AI onboarding form so we can build your voice agent.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <div className="grain" aria-hidden="true" />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

function Nav() {
  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
        padding: "1.25rem var(--pad)",
        background: "rgba(10, 9, 8, 0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div
        style={{
          maxWidth: "var(--maxw)",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="https://senzai.in"
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "0.15em",
            fontFamily: "var(--font-serif), Georgia, serif",
            fontSize: "1.35rem",
            fontWeight: 300,
            letterSpacing: "-0.02em",
          }}
        >
          <span
            style={{
              fontStyle: "italic",
              color: "var(--accent)",
              fontWeight: 400,
            }}
          >
            S
          </span>
          enza
          <span
            style={{
              fontSize: "0.6em",
              letterSpacing: "0.1em",
              color: "var(--muted)",
              marginLeft: "0.2em",
            }}
          >
            AI
          </span>
        </a>
        <span className="eyebrow">Client Onboarding</span>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--line)",
        padding: "2.5rem var(--pad)",
        textAlign: "center",
        color: "var(--faint)",
        fontSize: "0.85rem",
      }}
    >
      <div style={{ maxWidth: "var(--maxw)", margin: "0 auto" }}>
        &copy; {new Date().getFullYear()} Senza AI &middot; senza &middot;
        business without the missed call.
      </div>
    </footer>
  );
}
