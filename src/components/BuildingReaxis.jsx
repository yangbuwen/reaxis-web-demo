const buildStages = [
  {
    stage: "2023",
    title: "Noticed a Pattern",
    text: "Years of screen-heavy work revealed a recurring problem: people often respond to posture issues only after discomfort appears.",
  },
  {
    stage: "2024",
    title: "Built the First Prototype",
    text: "Experimented with wearable sensors and posture tracking systems. Early testing showed that alerts alone did not create lasting behavioral change.",
  },
  {
    stage: "2025",
    title: "Learned What Was Missing",
    text: "Research and experimentation revealed that users needed context, progress tracking, and guidance, not just reminders.",
  },
  {
    stage: "2026",
    title: "Building Reaxis",
    status: "Now",
    text: "Combining wearable sensing, AI-powered insights, and recovery-focused experiences into a single posture health platform.",
  },
];

function BuildingReaxis() {
  return (
    <section className="building-section" id="building">
      <div className="building-content">
        <div className="building-heading">
          <p className="eyebrow">Product Development</p>
          <h2>Building Reaxis</h2>
        </div>

        <div className="building-timeline" aria-label="Reaxis product development timeline">
          {buildStages.map((item) => (
            <article
              className={`building-stage${item.status ? " is-current" : ""}`}
              key={item.title}
            >
              <div className="building-marker" aria-hidden="true" />
              <div className="building-stage-copy">
                <span>{item.stage}</span>
                <h3>
                  {item.title}
                  {item.status && <em> — {item.status}</em>}
                </h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BuildingReaxis;
