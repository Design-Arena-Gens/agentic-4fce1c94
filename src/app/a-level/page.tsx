import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { CurriculumOverview } from "@/components/CurriculumOverview";
import { ConceptExplorer } from "@/components/ConceptExplorer";
import { PracticeGenerator } from "@/components/PracticeGenerator";
import { aLevelCurriculum } from "@/content/curriculum";

export default function ALevelPage() {
  return (
    <>
      <NavBar />
      <main>
        <div className="layout">
          <header className="hero" style={{ textAlign: "left" }}>
            <span className="badge">A-Level Maths</span>
            <h1>
              Secure{" "}
              <span className="gradient-text">grade A/A*</span> performance with structured lessons,
              mixed practice, and exam heuristics.
            </h1>
            <p>
              A full teaching sequence covering pure, statistics, and mechanics. Each module includes
              mastery checklists, common pitfalls, and command-word decoding so you can teach for
              deep understanding and exam-readiness simultaneously.
            </p>
            <div className="hero-actions" style={{ justifyContent: "flex-start" }}>
              <Link className="cta primary" href="/#practice">
                Jump to practice lab
              </Link>
              <Link className="cta secondary" href="/further-maths">
                Add Further Maths track
              </Link>
            </div>
          </header>

          <CurriculumOverview track={aLevelCurriculum} />
          <ConceptExplorer track={aLevelCurriculum} />

          <section className="section">
            <div className="section-header">
              <div>
                <span className="badge">Lesson Assets</span>
                <h2 className="section-title">High-impact teaching routines</h2>
              </div>
              <p className="section-subtitle">
                Blend these routines into weekly delivery to reinforce core knowledge, stretch top-end
                learners, and close gaps quickly.
              </p>
            </div>

            <div className="card-grid">
              <article className="card">
                <h3>Direct Instruction + Mini Whiteboards</h3>
                <p>
                  Launch each new concept with an anchor example, model solutions live, and collect
                  instant feedback using hinge questions.
                </p>
                <ul style={{ color: "var(--text-muted)", lineHeight: 1.6 }}>
                  <li>• 5-question entry tickets for prerequisite checks</li>
                  <li>• Structured worked example → pair practise → independent cycle</li>
                  <li>• Error analysis slides with common misconceptions</li>
                </ul>
              </article>
              <article className="card">
                <h3>Exam Rehearsal Workshops</h3>
                <p>
                  Run fortnightly sessions where students annotate past paper questions, identify
                  command words, and critique exemplar responses.
                </p>
                <ul style={{ color: "var(--text-muted)", lineHeight: 1.6 }}>
                  <li>• Annotated mark schemes with examiner commentary</li>
                  <li>• Peer review protocol focusing on method marks</li>
                  <li>• Exit tickets that convert to spaced retrieval prompts</li>
                </ul>
              </article>
              <article className="card">
                <h3>Assessment for Learning</h3>
                <p>
                  Weekly quiz generator aligned to the current cycle. Insight dashboard highlights weak
                  objectives and recommends targeted practice.
                </p>
                <ul style={{ color: "var(--text-muted)", lineHeight: 1.6 }}>
                  <li>• Exportable question banks for Google Forms or Teams</li>
                  <li>• Auto-tagging by topic, command word, and difficulty</li>
                  <li>• CSV downloads for quick MIS import</li>
                </ul>
              </article>
            </div>
          </section>

          <PracticeGenerator />
        </div>
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} Maths Mastery · A-Level track engineered for high performance.
      </footer>
    </>
  );
}
