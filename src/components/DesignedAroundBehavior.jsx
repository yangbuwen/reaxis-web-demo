const behaviorInsights = [
  {
    metric: "8+ Hours",
    label: "Average daily screen exposure",
    text: "Work, study, and entertainment increasingly happen in the same seated posture loop.",
  },
  {
    metric: "70%",
    label: "Experience neck or shoulder discomfort",
    text: "Discomfort often appears after repeated patterns have already become familiar.",
  },
  {
    metric: "Small Habits Matter",
    label: "Behavior compounds over time",
    text: "Gentle awareness can help people notice drift earlier and recover with less friction.",
  },
];

function DesignedAroundBehavior() {
  return (
    <section className="behavior-section" id="behavior">
      <div className="behavior-content">
        <div className="behavior-intro">
          <p className="eyebrow">Behavior Insight</p>
          <h2>Designed Around Real Behavior</h2>
          <p>
            Reaxis is built on a simple observation: the way we work, study,
            and use technology shapes the way we move.
          </p>
        </div>

        <div className="behavior-card-grid">
          {behaviorInsights.map((insight) => (
            <article className="behavior-card" key={insight.metric}>
              <span>{insight.metric}</span>
              <h3>{insight.label}</h3>
              <p>{insight.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DesignedAroundBehavior;
