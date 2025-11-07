import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { AssessmentTimeline } from "@/components/AssessmentTimeline";
import { CurriculumOverview } from "@/components/CurriculumOverview";
import { ConceptExplorer } from "@/components/ConceptExplorer";
import { PracticeGenerator } from "@/components/PracticeGenerator";
import { aLevelCurriculum, furtherMathsCurriculum } from "@/content/curriculum";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <div className="layout">
          <header className="hero">
            <span className="badge">A-Level & Further Maths</span>
            <h1>
              Build elite{" "}
              <span className="gradient-text">exam performance</span> with guided mastery, rapid
              practice, and revision intelligence.
            </h1>
            <p>
              Maths Mastery is your interactive teaching companion that blends specification-aligned
              explanations, live practice generation, and term-by-term planning. Designed for
              ambitious A-Level and Further Maths students aiming for grades A/A*.
            </p>
            <div className="hero-actions">
              <Link className="cta primary" href="/a-level">
                Explore A-Level Track
              </Link>
              <Link className="cta secondary" href="/further-maths">
                Unlock Further Maths
              </Link>
            </div>
          </header>

          <section className="section" id="tracks">
            <div className="section-header">
              <div>
                <span className="badge">Curriculum Bundles</span>
                <h2 className="section-title">Pick your pathway or combine for dual entry</h2>
              </div>
              <p className="section-subtitle">
                Each programme contains sequenced lessons, exam hacks, and practice drills aligned
                with UK A-Level exam boards.
              </p>
            </div>

            <div className="card-grid">
              <article className="card">
                <h3>A-Level Maths Core</h3>
                <p>
                  Pure maths confidence with calculus, algebra, and functions, plus applied mastery
                  in statistics and mechanics.
                </p>
                <ul style={{ color: "var(--text-muted)", lineHeight: 1.6 }}>
                  <li>• 70+ worked examples mapped to exam board specifications</li>
                  <li>• Mechanics clinic featuring dynamic and projectile motion</li>
                  <li>• Data-led revision targets based on past paper frequency</li>
                </ul>
                <Link className="cta secondary" href="/a-level">
                  View learning sequence
                </Link>
              </article>

              <article className="card">
                <h3>Further Maths Extension</h3>
                <p>
                  Take complex numbers, matrices, and advanced calculus to the next level with proof
                  strategies and modelling projects.
                </p>
                <ul style={{ color: "var(--text-muted)", lineHeight: 1.6 }}>
                  <li>• Concept sprints with interactive Argand and eigenvalue explorers</li>
                  <li>• Applied intensives for mechanics, statistics, or decision options</li>
                  <li>• Weekly problem classes curated from Olympiad-style sources</li>
                </ul>
                <Link className="cta secondary" href="/further-maths">
                  Master the extension track
                </Link>
              </article>
            </div>
          </section>

          <CurriculumOverview track={aLevelCurriculum} />
          <CurriculumOverview track={furtherMathsCurriculum} />

          <ConceptExplorer track={furtherMathsCurriculum} />
          <PracticeGenerator />
          <AssessmentTimeline />

          <p className="footnote">
            Maths Mastery is exam-board agnostic and supports OCR, Edexcel, and AQA specifications.
            Combine the adaptive practice lab with the roadmap to build a high-performance revision
            culture across your cohort.
          </p>
        </div>
      </main>
      <footer className="footer">© {new Date().getFullYear()} Maths Mastery · Build brilliance.</footer>
    </>
  );
}
