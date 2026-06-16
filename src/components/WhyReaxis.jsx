const storyPoints = [
  {
    label: "Problem",
    text: "Modern work keeps the body still while attention moves everywhere.",
  },
  {
    label: "Reality",
    text: "Most posture tools wait until discomfort appears. Reaxis is built for the moments before that pattern settles in.",
  },
  {
    label: "Belief",
    text: "Better posture should feel like quiet guidance, not another screen demanding attention.",
  },
];

function WhyReaxis() {
  return (
    <section className="cred-section why-section">
      <div className="why-content">
        <p className="eyebrow">Why Reaxis</p>
        <h2>Posture care should live in the rhythm of your day.</h2>
        <div className="why-story-grid">
          {storyPoints.map((point) => (
            <article className="why-story-item" key={point.label}>
              <span>{point.label}</span>
              <p>{point.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyReaxis;
