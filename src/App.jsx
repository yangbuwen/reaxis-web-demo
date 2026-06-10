import "./App.css";

// Cards shown in the "Why Reaxis?" section.
const problemCards = [
  {
    icon: "01",
    title: "Forward Head Posture",
    description:
      "Gentle reminders help you notice when your head drifts forward during the day.",
  },
  {
    icon: "02",
    title: "Neck Pain",
    description:
      "Posture insights can support healthier movement patterns that reduce daily strain.",
  },
  {
    icon: "03",
    title: "Poor Sleep",
    description:
      "Better posture habits may help ease tension that follows you into the night.",
  },
  {
    icon: "04",
    title: "Long Screen Time",
    description:
      "Reaxis helps you stay aware while working, studying, or scrolling for hours.",
  },
];

// Steps shown in the "How It Works" section.
const processSteps = [
  "Wearable Sensor",
  "Real-Time Detection",
  "AI Analysis",
  "Personalized Coaching",
  "Long-Term Habit Change",
];

function App() {
  return (
    <main className="app">
      {/* Section 1: Hero */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">AI Posture Health Coach</p>
          <h1>Reaxis</h1>
          <h2>
            Rebalance Your Posture.
            <br />
            Rebuild Your Habits.
          </h2>
          <p className="hero-description">
            An AI-powered wearable system that helps users improve posture
            through real-time monitoring and personalized coaching.
          </p>
          <a className="cta-button" href="#waitlist">
            Join Waitlist
          </a>
        </div>
      </section>

      {/* Section 2: Problem */}
      <section className="section problem-section">
        <div className="section-header">
          <h2>Why Reaxis?</h2>
        </div>

        <div className="problem-grid">
          {problemCards.map((card) => (
            <article className="problem-card" key={card.title}>
              <div className="icon-placeholder">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: Solution */}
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

      {/* Simple waitlist anchor for the hero CTA. */}
      <section className="waitlist-section" id="waitlist">
        <h2>Join the Reaxis waitlist</h2>
        <p>Be first to hear when early access opens.</p>
      </section>
    </main>
  );
}

export default App;