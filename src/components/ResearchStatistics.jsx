const postureStats = [
  {
    metric: "8+ hrs",
    label: "daily screen exposure",
    text: "Work, study, and recovery now happen around the same posture loop.",
  },
  {
    metric: "70%",
    label: "report neck or shoulder discomfort",
    text: "Discomfort often appears after small daily patterns have already settled in.",
  },
  {
    metric: "Instant",
    label: "feedback changes the moment",
    text: "Gentle cues help users notice drift while correction is still easy.",
  },
];

function ResearchStatistics() {
  return (
    <section className="research-stats-section" id="research">
      <div className="research-stats-content">
        <div className="research-stats-heading">
          <p className="eyebrow">Research & Statistics</p>
          <h2>Posture is shaped by repetition.</h2>
          <p>
            Reaxis is built for the small moments where timely feedback can
            turn awareness into a repeatable habit.
          </p>
        </div>

        <div className="research-stats-grid">
          {postureStats.map((stat) => (
            <article className="research-stat-card" key={stat.label}>
              <strong>{stat.metric}</strong>
              <span>{stat.label}</span>
              <p>{stat.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ResearchStatistics;
