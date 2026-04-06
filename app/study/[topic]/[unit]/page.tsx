"use client";
import { use, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { useSolar, TOPICS } from "@/app/SolarContext";
import { TOPIC_UNITS } from "@/app/studyData";
import { MathBlock } from "@/app/MathBlock";

export default function StudyPage({
  params,
}: {
  params: Promise<{ topic: string; unit: string }>;
}) {
  const { topic: topicSlug, unit: unitSlug } = use(params);
  const { setActiveTopic, activeTopic, loadingDone, setPanelHidden } = useSolar();

  const topic = TOPICS.find(t => t.slug === topicSlug);
  const units = topic ? TOPIC_UNITS[topicSlug] ?? [] : [];
  const unit  = units.find(u => u.slug === unitSlug);

  if (!topic || !unit) notFound();

  // Hide the topic panel — study page provides its own full-screen layout
  useEffect(() => {
    setPanelHidden(true);
    return () => setPanelHidden(false);
  }, [setPanelHidden]);

  // Keep canvas zoomed into the right planet (noUrlChange=true: stay at /study/...)
  useEffect(() => {
    if (!loadingDone) return;
    if (activeTopic?.slug !== topicSlug) {
      setActiveTopic(topic!, true);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicSlug, loadingDone]);

  const unitIndex = units.findIndex(u => u.slug === unitSlug);

  const [aiQuestions,  setAiQuestions]  = useState<{ question: string; answer: string }[]>([]);
  const [aiLoading,    setAiLoading]    = useState(false);
  const [aiError,      setAiError]      = useState<string | null>(null);
  const [revealedSet,  setRevealedSet]  = useState<Set<number>>(new Set());

  async function generateQuestions() {
    setAiLoading(true);
    setAiError(null);
    setRevealedSet(new Set());
    try {
      const res = await fetch("/api/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic!.name,
          unit:  unit!.title,
          points: unit!.points,
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setAiQuestions(data.questions ?? []);
    } catch {
      setAiError("Failed to generate questions — check your connection and try again.");
    } finally {
      setAiLoading(false);
    }
  }

  function toggleReveal(i: number) {
    setRevealedSet(prev => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  }

  return (
    <div className="study-page">
      <Link href={`/${topicSlug}`} className="study-back">
        ← Back to {topic!.name}
      </Link>

      <div className="study-content">
        {/* Header */}
        <div className="study-eyebrow" style={{ color: topic!.color }}>
          <div className="eyebrow-line" style={{ background: topic!.color }} />
          IB Physics · {topic!.name} · Unit {String(unitIndex + 1).padStart(2, "0")}
        </div>
        <h1 className="study-heading">{unit!.title}</h1>

        {/* Key points */}
        <section className="study-section">
          <h2 className="study-section-title" style={{ color: topic!.color }}>Key Concepts</h2>
          <ul className="study-key-points">
            {unit!.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </section>

        <section className="study-section">
          <h2 className="study-section-title" style={{ color: topic!.color }}>Summary</h2>
          <div className="study-summary">
            {unit!.summary.map((para, i) => <p key={i}>{para}</p>)}
          </div>
        </section>

        <section className="study-section">
          <h2 className="study-section-title" style={{ color: topic!.color }}>Key Formulas</h2>
          <div className="study-formulas-grid">
            {unit!.formulas.map((f, i) => (
              <div key={i} className="study-formula-card" style={{ borderColor: topic!.color + "25" }}>
                <div className="study-formula-label">{f.label}</div>
                <MathBlock latex={f.latex} />
              </div>
            ))}
          </div>
        </section>

        <section className="study-section">
          <h2 className="study-section-title" style={{ color: topic!.color }}>Practice Questions</h2>
          <div className="study-resource-list">
            <a
              href="https://revisiontown2024.pages.dev/#app/ib-physics/hl-2025/questionbank"
              target="_blank"
              rel="noopener noreferrer"
              className="study-resource-link"
              style={{ borderColor: topic!.color + "40", color: topic!.color }}
            >
              <span className="study-resource-icon">✦</span>
              <span className="study-resource-info">
                <strong>IB Question Bank</strong>
                <span className="study-resource-sub">Past paper questions — Revision Town</span>
              </span>
              <span className="study-resource-arrow">↗</span>
            </a>
            <a
              href="https://docs.google.com/spreadsheets/d/19G7JAGYuUD3udQSLOTC7CVJmANNU9XUq/edit?gid=164405306#gid=164405306"
              target="_blank"
              rel="noopener noreferrer"
              className="study-resource-link"
              style={{ borderColor: topic!.color + "40", color: topic!.color }}
            >
              <span className="study-resource-icon">⊞</span>
              <span className="study-resource-info">
                <strong>IB Student Question Bank</strong>
                <span className="study-resource-sub">Community-made question collection</span>
              </span>
              <span className="study-resource-arrow">↗</span>
            </a>
          </div>

          {/* AI Generated Questions */}
          <div className="study-ai-section">
            <button
              className="study-ai-btn"
              style={{ borderColor: topic!.color + "60", color: topic!.color }}
              onClick={generateQuestions}
              disabled={aiLoading}
            >
              {aiLoading ? (
                <>
                  <span className="study-ai-spinner" style={{ borderTopColor: topic!.color }} />
                  Generating…
                </>
              ) : (
                <>
                  <span className="study-ai-icon">✦</span>
                  {aiQuestions.length ? "Regenerate AI Questions" : "AI Generated Questions"}
                </>
              )}
            </button>

            {aiError && <p className="study-ai-error">{aiError}</p>}

            {aiQuestions.length > 0 && (
              <ol className="study-ai-questions">
                {aiQuestions.map((item, i) => {
                  const revealed = revealedSet.has(i);
                  return (
                    <li key={i} className="study-ai-question">
                      <span className="study-ai-q-num" style={{ color: topic!.color }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="study-ai-q-body">
                        <span>{item.question.replace(/^\d+[\.\)]\s*/, "")}</span>
                        <button
                          className="study-ai-reveal-btn"
                          style={{ borderColor: topic!.color + "50", color: topic!.color }}
                          onClick={() => toggleReveal(i)}
                        >
                          {revealed ? "Hide answer ▴" : "Reveal answer ▾"}
                        </button>
                        {revealed && (
                          <div
                            className="study-ai-answer"
                            style={{ borderColor: topic!.color + "30", background: topic!.color + "08" }}
                          >
                            {item.answer.split("\n").map((line, j) => (
                              <p key={j}>{line}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </section>

        <section className="study-section">
          <h2 className="study-section-title" style={{ color: topic!.color }}>Resources</h2>
          <div className="study-resource-list">
            <a
              href="https://tuhsphysics.ttsd.k12.or.us/DocumentsAndLectures/Documents/Misc/DataBooklet2025.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="study-resource-link"
              style={{ borderColor: topic!.color + "40", color: topic!.color }}
            >
              <span className="study-resource-icon">⬡</span>
              <span className="study-resource-info">
                <strong>IB Data Booklet 2025</strong>
                <span className="study-resource-sub">Official formula & data reference</span>
              </span>
              <span className="study-resource-arrow">↗</span>
            </a>
            <a
              href="https://docs.google.com/spreadsheets/d/19G7JAGYuUD3udQSLOTC7CVJmANNU9XUq/edit?gid=164405306#gid=164405306"
              target="_blank"
              rel="noopener noreferrer"
              className="study-resource-link"
              style={{ borderColor: topic!.color + "40", color: topic!.color }}
            >
              <span className="study-resource-icon">⊞</span>
              <span className="study-resource-info">
                <strong>IB Student Question Bank</strong>
                <span className="study-resource-sub">Community-made question collection</span>
              </span>
              <span className="study-resource-arrow">↗</span>
            </a>
            <a
              href="https://phet.colorado.edu"
              target="_blank"
              rel="noopener noreferrer"
              className="study-resource-link"
              style={{ borderColor: topic!.color + "40", color: topic!.color }}
            >
              <span className="study-resource-icon">◎</span>
              <span className="study-resource-info">
                <strong>PhET Simulations</strong>
                <span className="study-resource-sub">Interactive physics simulations</span>
              </span>
              <span className="study-resource-arrow">↗</span>
            </a>
          </div>
        </section>

        {unit!.sim && (
          <section className="study-section">
            <h2 className="study-section-title" style={{ color: topic!.color }}>Interactive Simulation</h2>
            <Link
              href={`/${topicSlug}`}
              className="study-sim-link"
              style={{ borderColor: topic!.color + "40", color: topic!.color }}
            >
              <span className="study-sim-link-icon">⬡</span>
              {unit!.sim.name} — open in topic explorer
            </Link>
          </section>
        )}

        {/* Unit navigation */}
        <div className="study-unit-nav">
          {unitIndex > 0 && (
            <Link
              href={`/study/${topicSlug}/${units[unitIndex - 1].slug}`}
              className="study-unit-nav-btn"
              style={{ borderColor: topic!.color + "30", color: topic!.color }}
            >
              ← {units[unitIndex - 1].title}
            </Link>
          )}
          {unitIndex < units.length - 1 && (
            <Link
              href={`/study/${topicSlug}/${units[unitIndex + 1].slug}`}
              className="study-unit-nav-btn study-unit-nav-btn--next"
              style={{ borderColor: topic!.color + "30", color: topic!.color }}
            >
              {units[unitIndex + 1].title} →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
