const buildStages = [
  {
    stage: "Stage 01",
    meta: "Personal Observation",
    title: "Problem Discovery",
    text: "A personal posture problem became the starting point.",
  },
  {
    stage: "Stage 02",
    title: "Prototype Exploration",
    text: "Early models tested how sensing and gentle feedback could live on the body.",
  },
  {
    stage: "Stage 03",
    title: "Product Experience",
    status: "Now",
    text: "The wearable and app now work together as one posture health experience.",
  },
];

function BuildingReaxis() {
  return (
    <section className="building-section" id="building">
      <div className="building-content">
        <div className="building-heading">
          <p className="eyebrow">Product Timeline</p>
          <h2>Problem to product.</h2>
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
                {item.meta && <small>{item.meta}</small>}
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
