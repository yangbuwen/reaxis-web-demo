const researchAreas = [
  {
    title: "Motion Tracking",
    text: "Capturing posture patterns as they happen throughout the day.",
  },
  {
    title: "Haptic Feedback",
    text: "Using subtle cues to support awareness without interruption.",
  },
  {
    title: "Behavior Change",
    text: "Helping small corrections become repeatable daily habits.",
  },
  {
    title: "Mobile Insights",
    text: "Turning wearable signals into clear progress users can understand.",
  },
];

function BuiltOnResearch() {
  return (
    <section className="cred-section research-section">
      <div className="cred-header">
        <p className="eyebrow">Built On Research</p>
        <h2>Grounded in the signals that shape healthier posture.</h2>
      </div>

      <div className="research-grid">
        {researchAreas.map((area) => (
          <article className="research-card" key={area.title}>
            <h3>{area.title}</h3>
            <p>{area.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BuiltOnResearch;
