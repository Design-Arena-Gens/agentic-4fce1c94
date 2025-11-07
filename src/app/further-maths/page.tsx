import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { CurriculumOverview } from "@/components/CurriculumOverview";
import { ConceptExplorer } from "@/components/ConceptExplorer";
import { PracticeGenerator } from "@/components/PracticeGenerator";
import { furtherMathsCurriculum } from "@/content/curriculum";

export default function FurtherMathsPage() {
  return (
    <>
      <NavBar />
      <main>
        <div className="layout">
          <header className="hero" style={{ textAlign: "left" }}>
            <span className="badge">A-Level Further Maths</span>
            <h1>
              Engineer{" "}
              <span className="gradient-text">top-band distinction</span> with rigorous proof,
              modelling, and problem-solving studios.
            </h1>
            <p>
              A premium Further Maths teaching suite blending advanced pure content with applied
              options. Use animated visualisers, proof scaffolds, and research-driven practice sets
              to stretch Mathematica-ready learners.
            </p>
            <div className="hero-actions" style={{ justifyContent: "flex-start" }}>
              <Link className="cta primary" href="/#practice">
                Launch practice lab
              </Link>
              <Link className="cta secondary" href="/a-level">
                Back to core maths
              </Link>
            </div>
          </header>

          <CurriculumOverview track={furtherMathsCurriculum} />
          <ConceptExplorer track={furtherMathsCurriculum} />

          <section className="section">
            <div className="section-header">
              <div>
                <span className="badge">Advanced Studios</span>
                <h2 className="section-title">Deep learning experiences for Further Maths</h2>
              </div>
              <p className="section-subtitle">
                These studio sessions integrate multi-step reasoning, real-world modelling, and
                strategic proof building to prepare for the toughest exam items.
              </p>
            </div>

            <div className="card-grid">
              <article className="card">
                <h3>Complex Analysis Lab</h3>
                <p>
                  Map complex functions from algebraic to geometric interpretations with dynamic
                  Argand plotting and loci tracing challenges.
                </p>
                <ul style={{ color: "var(--text-muted)", lineHeight: 1.6 }}>
                  <li>• Interactive polar/Cartesian transformations</li>
                  <li>• De Moivre identity derivations with visual proofs</li>
                  <li>• Loci classification with inequality-based reasoning</li>
                </ul>
              </article>
              <article className="card">
                <h3>Matrix Intelligence Workshop</h3>
                <p>
                  Diagonalise matrices, simulate transformations, and connect eigen-theory to
                  differential equation stability.
                </p>
                <ul style={{ color: "var(--text-muted)", lineHeight: 1.6 }}>
                  <li>• Explore eigenspaces with interactive sliders</li>
                  <li>• Matrix power sandboxes for recurrence relations</li>
                  <li>• Visual phase portraits for coupled systems</li>
                </ul>
              </article>
              <article className="card">
                <h3>Proof & Modelling Playground</h3>
                <p>
                  Combine rigorous proof writing with applied modelling; transition from conjecture to
                  formal solutions step-by-step.
                </p>
                <ul style={{ color: "var(--text-muted)", lineHeight: 1.6 }}>
                  <li>• Guided proof templates with student annotation slots</li>
                  <li>• Modelling briefs covering mechanics, stats, decision</li>
                  <li>• Reflection prompts linked to exam mark scheme bands</li>
                </ul>
              </article>
            </div>
          </section>

          <PracticeGenerator />
        </div>
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} Maths Mastery · Further Maths excellence unlocked.
      </footer>
    </>
  );
}
