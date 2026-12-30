"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { FormSection, Field } from "@/lib/onboarding";
import { site } from "@/lib/content";
import styles from "./OnboardingForm.module.css";

interface Props {
  sections: FormSection[];
  formName: string;
}

export default function OnboardingForm({ sections, formName }: Props) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const [checks, setChecks] = useState<Record<string, string[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);
  const draftKey = `onboarding-draft:${formName}`;

  // Restore after mount, since the static HTML has no access to localStorage
  useEffect(() => {
    try {
      const draft = JSON.parse(localStorage.getItem(draftKey) || "null");
      if (draft) {
        setValues(draft.values || {});
        setChecks(draft.checks || {});
        setStep(Math.min(draft.step || 0, sections.length - 1));
      }
    } catch {}
    setLoaded(true);
  }, [draftKey, sections.length]);

  useEffect(() => {
    if (!loaded || submitted) return;
    try {
      localStorage.setItem(draftKey, JSON.stringify({ values, checks, step }));
    } catch {}
  }, [draftKey, loaded, submitted, values, checks, step]);

  const clearDraft = () => {
    try {
      localStorage.removeItem(draftKey);
    } catch {}
  };

  const startOver = () => {
    if (!window.confirm("Clear all your answers and start over?")) return;
    clearDraft();
    setValues({});
    setChecks({});
    setStep(0);
  };

  const section = sections[step];
  const total = sections.length;
  const progress = ((step + 1) / total) * 100;

  const scrollToTop = () => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    scrollToTop();
  }, [step]);

  const set = useCallback((name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
  }, []);

  const toggleCheck = useCallback((name: string, option: string) => {
    setChecks((prev) => {
      const arr = prev[name] || [];
      return {
        ...prev,
        [name]: arr.includes(option)
          ? arr.filter((o) => o !== option)
          : [...arr, option],
      };
    });
  }, []);

  const buildPayload = useCallback(() => {
    const payload: {
      formName: string;
      businessName: string;
      sections: { title: string; questions: { label: string; answer: string }[] }[];
    } = {
      formName,
      businessName: values.biz_legal_name || "New Client",
      sections: [],
    };

    for (const sec of sections) {
      const qs: { label: string; answer: string }[] = [];
      for (const q of sec.questions) {
        const parts: string[] = [];
        for (const f of q.fields) {
          if (f.type === "conditional") {
            const show = f.showWhen.values.includes(values[f.showWhen.field] || "");
            if (show && values[f.name]) {
              parts.push(`${f.label || ""}: ${values[f.name]}`);
            }
            continue;
          }
          if (f.type === "checkbox") {
            const selected = checks[f.name] || [];
            if (selected.length) {
              const prefix = f.label ? `${f.label}: ` : "";
              parts.push(`${prefix}${selected.join(", ")}`);
            }
          } else if (values[f.name]) {
            const prefix = f.label ? `${f.label}: ` : "";
            parts.push(`${prefix}${values[f.name]}`);
          }
        }
        qs.push({ label: q.label, answer: parts.join("\n") });
      }
      payload.sections.push({ title: sec.title, questions: qs });
    }
    return payload;
  }, [sections, formName, values, checks]);

  const handleSubmit = async () => {
    setSubmitting(true);
    setError("");
    try {
      await fetch(site.scriptUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(buildPayload()),
      });
      setSubmitted(true);
      clearDraft();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className={`${styles.success} container`}>
        <span className={styles.successIcon}>{"\u2713"}</span>
        <h2 className={styles.successTitle}>
          You&rsquo;re all <em>set.</em>
        </h2>
        <p className={styles.successNote}>
          Your answers have been submitted securely. Now book your onboarding
          call so we can walk through everything together.
        </p>
        <div className={styles.successActions}>
          <a
            href="https://calendly.com/shambhawi3249/senza-ai-onboarding-call"
            target="_blank"
            rel="noreferrer"
            className="btn btn--primary"
          >
            Book your onboarding call
            <span className="arrow" aria-hidden="true">{"\u2192"}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Progress */}
      <div className={styles.progress} ref={topRef}>
        <div className={styles.progressInner}>
          <span className={styles.progressLabel}>
            {step + 1} / {total}
          </span>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <div className={styles.pills} style={{ marginTop: "0.75rem" }}>
          {sections.map((s, i) => (
            <button
              key={s.id}
              className={`${styles.pill} ${
                i === step
                  ? styles.pillActive
                  : i < step
                  ? styles.pillDone
                  : ""
              }`}
              onClick={() => setStep(i)}
            >
              {s.title}
            </button>
          ))}
        </div>
      </div>

      {/* Current section */}
      <div className={`${styles.step} container`}>
        <div className={styles.stepHeader}>
          <div className={styles.stepNumber}>
            Section {String(step + 1).padStart(2, "0")}
          </div>
          <h2 className={styles.stepTitle}>{section.title}</h2>
        </div>

        <div className={styles.questions}>
          {section.questions.map((q, qi) => (
            <div key={qi} className={styles.question}>
              <p className={styles.qLabel}>{q.label}</p>
              {q.hint && <p className={styles.qHint}>{q.hint}</p>}
              <div className={styles.qFields}>
                {q.fields.map((f) => (
                  <FieldRenderer
                    key={f.name}
                    field={f}
                    value={values[f.name] || ""}
                    checked={checks[f.name] || []}
                    allValues={values}
                    onChange={set}
                    onToggle={toggleCheck}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className={styles.nav}>
          {step > 0 && (
            <button className={styles.navBack} onClick={() => setStep(step - 1)}>
              {"\u2190"} Back
            </button>
          )}
          <div className={styles.navSpacer} />
          {step < total - 1 ? (
            <button
              className="btn btn--primary"
              onClick={() => setStep(step + 1)}
            >
              Continue
              <span className="arrow" aria-hidden="true">{"\u2192"}</span>
            </button>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.5rem" }}>
              <button
                className="btn btn--primary"
                onClick={handleSubmit}
                disabled={submitting}
                style={submitting ? { opacity: 0.6, pointerEvents: "none" } : {}}
              >
                {submitting ? "Submitting\u2026" : "Submit"}
                <span className="arrow" aria-hidden="true">{"\u2192"}</span>
              </button>
              {error && <p style={{ color: "var(--accent)", fontSize: "0.85rem" }}>{error}</p>}
            </div>
          )}
        </div>

        <p className={styles.qHint} style={{ marginTop: "1.5rem", textAlign: "center" }}>
          Your progress is saved in this browser.{" "}
          <button
            type="button"
            onClick={startOver}
            style={{ background: "none", border: 0, padding: 0, color: "inherit", font: "inherit", textDecoration: "underline", cursor: "pointer" }}
          >
            Start over
          </button>
        </p>
      </div>
    </>
  );
}

/* ---------- Field renderer ---------- */

function FieldRenderer({
  field,
  value,
  checked,
  allValues,
  onChange,
  onToggle,
}: {
  field: Field;
  value: string;
  checked: string[];
  allValues: Record<string, string>;
  onChange: (name: string, value: string) => void;
  onToggle: (name: string, option: string) => void;
}) {
  switch (field.type) {
    case "text":
    case "email":
    case "tel":
      return (
        <div className={styles.fieldWrap}>
          {field.label && <span className={styles.fieldLabel}>{field.label}</span>}
          <input
            className={styles.input}
            type={field.type}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => onChange(field.name, e.target.value)}
          />
        </div>
      );

    case "textarea":
      return (
        <div className={styles.fieldWrap}>
          {field.label && <span className={styles.fieldLabel}>{field.label}</span>}
          <textarea
            className={styles.textarea}
            placeholder={field.placeholder}
            rows={field.rows || 3}
            value={value}
            onChange={(e) => onChange(field.name, e.target.value)}
          />
        </div>
      );

    case "radio":
      return (
        <div className={styles.fieldWrap}>
          {field.label && <span className={styles.fieldLabel}>{field.label}</span>}
          <div className={styles.optionGroup}>
            {field.options.map((opt) => (
              <label
                key={opt}
                className={`${styles.optionLabel} ${
                  value === opt ? styles.selected : ""
                }`}
              >
                <input
                  type="radio"
                  name={field.name}
                  value={opt}
                  checked={value === opt}
                  onChange={() => onChange(field.name, opt)}
                />
                <span className={styles.optionDot} />
                {opt}
              </label>
            ))}
          </div>
        </div>
      );

    case "checkbox":
      return (
        <div className={styles.fieldWrap}>
          {field.label && <span className={styles.fieldLabel}>{field.label}</span>}
          <div className={styles.optionGroup}>
            {field.options.map((opt) => (
              <label
                key={opt}
                className={`${styles.optionLabel} ${
                  checked.includes(opt) ? styles.selected : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked.includes(opt)}
                  onChange={() => onToggle(field.name, opt)}
                />
                <span className={styles.optionCheck}>
                  <span className={styles.checkMark}>{"\u2713"}</span>
                </span>
                {opt}
              </label>
            ))}
          </div>
        </div>
      );

    case "conditional": {
      const visible = field.showWhen.values.includes(
        allValues[field.showWhen.field] || ""
      );
      const InputTag = field.inputType === "textarea" ? "textarea" : "input";
      return (
        <div
          className={`${styles.conditional} ${
            visible ? styles.conditionalOpen : ""
          }`}
        >
          <div className={styles.fieldWrap}>
            {field.label && (
              <span className={styles.fieldLabel}>{field.label}</span>
            )}
            <InputTag
              className={
                field.inputType === "textarea" ? styles.textarea : styles.input
              }
              placeholder={field.placeholder}
              value={allValues[field.name] || ""}
              onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                onChange(field.name, e.target.value)
              }
              {...(field.inputType === "textarea" && field.rows
                ? { rows: field.rows }
                : {})}
            />
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
