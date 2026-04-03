"use client";
import { use, useEffect } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { useSolar, TOPICS } from "@/app/SolarContext";
import { TOPIC_UNITS } from "@/app/studyData";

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
          <div className="study-placeholder">
            <span>Content coming soon — concise topic summaries written by IB students.</span>
          </div>
        </section>

        <section className="study-section">
          <h2 className="study-section-title" style={{ color: topic!.color }}>Key Formulas</h2>
          <div className="study-placeholder">
            <span>Content coming soon — formulae, derivations, and worked examples.</span>
          </div>
        </section>

        <section className="study-section">
          <h2 className="study-section-title" style={{ color: topic!.color }}>Practice Questions</h2>
          <div className="study-placeholder">
            <span>Content coming soon — past paper questions and student solutions.</span>
          </div>
        </section>

        <section className="study-section">
          <h2 className="study-section-title" style={{ color: topic!.color }}>Resources</h2>
          <div className="study-placeholder">
            <span>Content coming soon — notes, videos, and IB student resources.</span>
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
