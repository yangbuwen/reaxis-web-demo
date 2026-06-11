// Steps shown in the "How It Works" section.
const processSteps = [
  "Wearable Sensor",
  "Real-Time Detection",
  "AI Analysis",
  "Personalized Coaching",
  "Long-Term Habit Change",
];

// This component contains the process flow section.
function Solution() {
  return (
    <section className="section solution-section">
      <div className="section-header">
        <h2>How It Works</h2>
      </div>

      <div className="process-flow">
        {processSteps.map((step, index) => (
          <div className="process-item" key={step}>
            <div className="process-card">{step}</div>
            {index < processSteps.length - 1 && (
              <div className="process-arrow">↓</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// export default makes this component available to import in App.jsx.
export default Solution;