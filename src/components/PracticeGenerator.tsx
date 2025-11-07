"use client";

import { useMemo, useState } from "react";
import { practiceBank, type PracticeQuestion } from "@/content/questions";

type TrackFilter = "a-level" | "further-maths" | "mixed";
type DifficultyFilter = "All" | PracticeQuestion["difficulty"];

const trackLabels: Record<TrackFilter, string> = {
  "a-level": "A-Level",
  "further-maths": "Further Maths",
  mixed: "Mixed"
};

export function PracticeGenerator() {
  const [track, setTrack] = useState<TrackFilter>("mixed");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const filtered = useMemo(() => {
    return practiceBank.filter(question => {
      const trackMatch = track === "mixed" || question.track === track;
      const difficultyMatch = difficulty === "All" || question.difficulty === difficulty;
      return trackMatch && difficultyMatch;
    });
  }, [track, difficulty]);

  const activeQuestion = filtered[currentIndex % filtered.length] ?? null;

  const handleNext = () => {
    if (!filtered.length) return;
    setCurrentIndex(prev => (prev + 1) % filtered.length);
    setShowHint(false);
    setShowSolution(false);
  };

  const handlePrevious = () => {
    if (!filtered.length) return;
    setCurrentIndex(prev => (prev - 1 + filtered.length) % filtered.length);
    setShowHint(false);
    setShowSolution(false);
  };

  return (
    <section className="section" id="practice">
      <div className="section-header">
        <div>
          <span className="badge">Practice Lab</span>
          <h2 className="section-title">Generate examiner-style questions instantly</h2>
        </div>
        <p className="section-subtitle">
          Filter by course track and difficulty, reveal hints progressively, and check worked
          solutions designed to match mark schemes.
        </p>
      </div>

      <div
        style={{
          background: "rgba(11, 17, 32, 0.85)",
          borderRadius: "1.5rem",
          padding: "1.75rem",
          border: "1px solid var(--border)",
          boxShadow: "var(--shadow)",
          display: "grid",
          gap: "1.5rem"
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            {(["mixed", "a-level", "further-maths"] as TrackFilter[]).map(option => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setTrack(option);
                  setCurrentIndex(0);
                  setShowHint(false);
                  setShowSolution(false);
                }}
                style={{
                  padding: "0.5rem 1.2rem",
                  borderRadius: "0.9rem",
                  border: "1px solid",
                  borderColor:
                    track === option ? "rgba(59, 130, 246, 0.8)" : "rgba(148, 163, 184, 0.3)",
                  background:
                    track === option ? "rgba(59, 130, 246, 0.2)" : "rgba(17, 24, 39, 0.65)",
                  color: track === option ? "#e0f2fe" : "var(--text-muted)",
                  fontWeight: track === option ? 600 : 500
                }}
              >
                {trackLabels[option]}
              </button>
            ))}
          </div>

          <select
            value={difficulty}
            onChange={event => {
              setDifficulty(event.target.value as DifficultyFilter);
              setCurrentIndex(0);
              setShowHint(false);
              setShowSolution(false);
            }}
            style={{
              appearance: "none",
              background: "rgba(17, 24, 39, 0.65)",
              border: "1px solid rgba(148, 163, 184, 0.3)",
              color: "var(--text)",
              padding: "0.5rem 1rem",
              borderRadius: "0.85rem",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            <option value="All">All difficulties</option>
            <option value="Core">Core</option>
            <option value="Challenge">Challenge</option>
            <option value="Extension">Extension</option>
          </select>
        </div>

        {!activeQuestion ? (
          <div style={{ color: "var(--text-muted)", fontStyle: "italic" }}>
            No questions match the selected filters yet. Try broadening your selection.
          </div>
        ) : (
          <article
            style={{
              display: "grid",
              gap: "1rem",
              background: "rgba(17, 24, 39, 0.5)",
              borderRadius: "1.25rem",
              border: "1px solid rgba(59, 130, 246, 0.25)",
              padding: "1.5rem"
            }}
          >
            <header
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                gap: "0.75rem",
                alignItems: "center"
              }}
            >
              <div>
                <h3 style={{ marginBottom: "0.35rem" }}>{activeQuestion.topic}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                  Difficulty: {activeQuestion.difficulty} · Track: {trackLabels[activeQuestion.track]}
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {activeQuestion.tags.map(tag => (
                  <span
                    key={tag}
                    style={{
                      padding: "0.35rem 0.75rem",
                      borderRadius: "999px",
                      background: "rgba(59, 130, 246, 0.18)",
                      color: "#bfdbfe",
                      fontSize: "0.75rem",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase"
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </header>

            <p style={{ fontSize: "1.05rem", lineHeight: 1.6 }}>{activeQuestion.question}</p>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => setShowHint(prev => !prev)}
                style={{
                  padding: "0.6rem 1.1rem",
                  borderRadius: "0.85rem",
                  border: "1px solid rgba(148, 163, 184, 0.35)",
                  background: showHint ? "rgba(59,130,246,0.2)" : "transparent",
                  color: showHint ? "#e0f2fe" : "var(--text)",
                  fontWeight: 600
                }}
              >
                {showHint ? "Hide hint" : "Reveal hint"}
              </button>
              <button
                type="button"
                onClick={() => setShowSolution(prev => !prev)}
                style={{
                  padding: "0.6rem 1.1rem",
                  borderRadius: "0.85rem",
                  border: "1px solid rgba(59, 130, 246, 0.5)",
                  background: showSolution ? "rgba(59,130,246,0.25)" : "rgba(59,130,246,0.2)",
                  color: "#e0f2fe",
                  fontWeight: 600
                }}
              >
                {showSolution ? "Hide solution" : "Reveal solution"}
              </button>
            </div>

            {showHint && (
              <div
                style={{
                  padding: "1rem",
                  borderRadius: "1rem",
                  border: "1px dashed rgba(148, 163, 184, 0.6)",
                  background: "rgba(15, 23, 42, 0.7)"
                }}
              >
                <strong style={{ display: "block", marginBottom: "0.5rem", color: "#facc15" }}>
                  Hint
                </strong>
                <p style={{ color: "var(--text-muted)" }}>{activeQuestion.hint ?? "Think it through logically; no hint provided for this one."}</p>
              </div>
            )}

            {showSolution && (
              <div
                style={{
                  padding: "1.25rem",
                  borderRadius: "1rem",
                  border: "1px solid rgba(34, 197, 94, 0.4)",
                  background: "rgba(21, 128, 61, 0.15)",
                  display: "grid",
                  gap: "0.6rem"
                }}
              >
                <strong style={{ color: "#bbf7d0" }}>Solution Outline</strong>
                <p style={{ color: "var(--text)" }}>{activeQuestion.solution}</p>
              </div>
            )}

            <footer style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
              <button
                type="button"
                onClick={handlePrevious}
                style={{
                  padding: "0.5rem 1.4rem",
                  borderRadius: "999px",
                  border: "1px solid rgba(148, 163, 184, 0.35)",
                  background: "transparent",
                  color: "var(--text)"
                }}
              >
                Previous
              </button>
              <button
                type="button"
                onClick={handleNext}
                style={{
                  padding: "0.5rem 1.4rem",
                  borderRadius: "999px",
                  border: "1px solid rgba(59, 130, 246, 0.6)",
                  background: "rgba(59,130,246,0.25)",
                  color: "#e0f2fe",
                  fontWeight: 600
                }}
              >
                Next Question
              </button>
            </footer>
          </article>
        )}
      </div>
    </section>
  );
}
