type Milestone = {
  label: string;
  month: string;
  focus: string;
  deliverable: string;
};

const milestones: Milestone[] = [
  {
    label: "Autumn Term",
    month: "September – October",
    focus: "Foundation Diagnostics",
    deliverable:
      "Baseline assessments, topic audits, and personalised action plans for algebra, trigonometry, and calculus fundamentals."
  },
  {
    label: "Winter Term",
    month: "November – December",
    focus: "Fluency & Mixed Practice",
    deliverable:
      "Weekly blended problem sets, mini mocks covering Paper 1 & statistics/mechanics crossovers, gap-filling micro lessons."
  },
  {
    label: "Mock Season",
    month: "January – February",
    focus: "Exam Technique Upgrade",
    deliverable:
      "Full-length timed papers with examiner mark scheme reviews, grade boundary insights, and feedback clinics."
  },
  {
    label: "Spring Sprint",
    month: "March – April",
    focus: "Further Maths Intensives",
    deliverable:
      "Deep dives on complex numbers, matrices, and differential equations with structured revision booklets."
  },
  {
    label: "Final Countdown",
    month: "May – June",
    focus: "High-Yield Revision",
    deliverable:
      "Active recall drills, exam day rehearsal, and last-mile strategy workshops to secure top-grade responses."
  }
];

export function AssessmentTimeline() {
  return (
    <section className="section" id="timeline">
      <div className="section-header">
        <div>
          <span className="badge">Assessment Roadmap</span>
          <h2 className="section-title">Structured pacing from September to exams</h2>
        </div>
        <p className="section-subtitle">
          Use the timeline to anchor revision cycles, integrate mock papers, and align Further Maths
          intensives without burning out.
        </p>
      </div>

      <div className="card-grid">
        {milestones.map(event => (
          <article className="card" key={event.label}>
            <h3>{event.label}</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{event.month}</p>
            <strong style={{ color: "white" }}>{event.focus}</strong>
            <p>{event.deliverable}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
