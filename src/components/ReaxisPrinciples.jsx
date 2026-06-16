const principles = [
  {
    title: "Invisible until needed",
    text: "Guidance should stay quiet until the moment it can help.",
  },
  {
    title: "Designed for consistency",
    text: "A health product only works if it fits the days people actually live.",
  },
  {
    title: "Data with restraint",
    text: "Insights should clarify behavior without turning posture into noise.",
  },
  {
    title: "Human-first feedback",
    text: "Haptics, coaching, and progress signals should feel calm, not punitive.",
  },
];

function ReaxisPrinciples() {
  return (
    <section className="cred-section principles-section">
      <div className="cred-header">
        <p className="eyebrow">Reaxis Principles</p>
        <h2>A quieter standard for wearable health.</h2>
      </div>

      <div className="principles-grid">
        {principles.map((principle) => (
          <article className="principle-card" key={principle.title}>
            <h3>{principle.title}</h3>
            <p>{principle.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ReaxisPrinciples;
