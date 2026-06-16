const existenceSteps = [
  {
    label: "The Problem",
    text: "Most posture solutions react after discomfort appears.",
  },
  {
    label: "The Research",
    text: "Research and experimentation revealed that awareness alone rarely changes behavior.",
  },
  {
    label: "The Prototype",
    text: "Early wearable prototypes explored how real-time feedback could support healthier habits.",
  },
  {
    label: "The Learning",
    text: "The real challenge was not detection. It was helping people build consistency.",
  },
];

function WhyReaxisExists() {
  return (
    <section className="exists-section">
      <div className="exists-content">
        <div className="exists-heading">
          <p className="eyebrow">Why Reaxis Exists</p>
          <h2>A journey from posture awareness to behavior change.</h2>
        </div>

        <div className="exists-story">
          {existenceSteps.map((step) => (
            <article className="exists-step" key={step.label}>
              <span>{step.label}</span>
              <p>{step.text}</p>
            </article>
          ))}
        </div>

        <p className="exists-closing">That realization became Reaxis.</p>
      </div>
    </section>
  );
}

export default WhyReaxisExists;
