/* eslint-disable react/no-array-index-key */
"use client";

import { useMemo, useState } from "react";
import type { CurriculumTrack, Topic } from "@/content/curriculum";

type Props = {
  track: CurriculumTrack;
};

type ConceptCard = {
  label: string;
  hook: string;
  objective: Topic["objectives"][number];
  topic: Topic;
};

export function ConceptExplorer({ track }: Props) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const conceptCards = useMemo<ConceptCard[]>(() => {
    return track.themes.flatMap(topic =>
      topic.objectives.map(objective => ({
        label: topic.heading,
        hook: topic.focus,
        objective,
        topic
      }))
    );
  }, [track]);

  const activeCard = conceptCards[selectedIndex];

  return (
    <section className="section" id="concepts">
      <div className="section-header">
        <div>
          <span className="badge">Concept Explorer</span>
          <h2 className="section-title">Mastery snapshots for each core concept</h2>
        </div>
        <p className="section-subtitle">
          Swipe through the carousel to reveal step-by-step explanations and key exam triggers for
          the chosen topic.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gap: "1.5rem",
          background: "linear-gradient(135deg, rgba(59,130,246,0.15), rgba(99,102,241,0.12))",
          borderRadius: "1.5rem",
          padding: "1.5rem",
          border: "1px solid var(--border)",
          boxShadow: "var(--shadow)"
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            flexWrap: "wrap"
          }}
        >
          {conceptCards.map((card, index) => {
            const isActive = index === selectedIndex;
            return (
              <button
                key={`${card.label}-${card.objective.title}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                style={{
                  padding: "0.65rem 1rem",
                  borderRadius: "0.85rem",
                  border: "1px solid",
                  borderColor: isActive ? "rgba(59, 130, 246, 0.75)" : "rgba(148, 163, 184, 0.25)",
                  background: isActive ? "rgba(59, 130, 246, 0.2)" : "rgba(15, 23, 42, 0.55)",
                  color: isActive ? "#e0f2fe" : "var(--text-muted)",
                  fontWeight: isActive ? 600 : 500,
                  transition: "all 0.2s ease"
                }}
              >
                {card.objective.title}
              </button>
            );
          })}
        </div>

        {activeCard && (
          <article
            style={{
              display: "grid",
              gap: "1rem",
              padding: "1.5rem",
              borderRadius: "1.25rem",
              background: "rgba(11, 17, 32, 0.85)",
              border: "1px solid rgba(148,163,184,0.25)"
            }}
          >
            <header style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <span className="badge" style={{ alignSelf: "flex-start" }}>
                {activeCard.label}
              </span>
              <h3 style={{ fontSize: "1.35rem" }}>{activeCard.objective.title}</h3>
              <p style={{ color: "var(--text-muted)" }}>{activeCard.hook}</p>
            </header>
            <p style={{ fontSize: "1.05rem" }}>{activeCard.objective.description}</p>

            <div
              style={{
                display: "grid",
                gap: "0.8rem",
                padding: "1rem",
                background: "rgba(59, 130, 246, 0.12)",
                borderRadius: "1rem",
                border: "1px solid rgba(59,130,246,0.25)"
              }}
            >
              <strong style={{ color: "#bfdbfe" }}>Mastery Checklist</strong>
              <ul style={{ color: "var(--text-muted)", listStyle: "none", display: "grid", gap: "0.35rem" }}>
                {activeCard.objective.masteryTips.map((tip, index) => (
                  <li key={index}>✅ {tip}</li>
                ))}
              </ul>
            </div>

            <footer style={{ fontSize: "0.95rem", color: "var(--text-muted)" }}>
              Exam Insight: {activeCard.topic.examImpact}
            </footer>
          </article>
        )}
      </div>
    </section>
  );
}
