import type { CurriculumTrack } from "@/content/curriculum";

type Props = {
  track: CurriculumTrack;
};

export function CurriculumOverview({ track }: Props) {
  return (
    <section className="section" id="curriculum">
      <div className="section-header">
        <div>
          <span className="badge">{track.name}</span>
          <h2 className="section-title">{track.summary}</h2>
        </div>
        <p className="section-subtitle">
          Deep-dive into examinable themes with learning objectives, mastery strategies, and exam
          pointers.
        </p>
      </div>

      <div className="card-grid">
        {track.themes.map(theme => (
          <article className="card" key={theme.id}>
            <h3>{theme.heading}</h3>
            <p className="section-subtitle">{theme.focus}</p>
            <div className="feature-list">
              {theme.objectives.map(objective => (
                <div className="feature-item" key={objective.title}>
                  <strong>{objective.title}</strong>
                  <p>{objective.description}</p>
                  <ul style={{ marginLeft: "1rem", color: "var(--text-muted)", fontSize: "0.9rem" }}>
                    {objective.masteryTips.map(tip => (
                      <li key={tip} style={{ marginBottom: "0.25rem" }}>
                        • {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p style={{ color: "var(--accent)", fontWeight: 600 }}>{theme.examImpact}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
