const communityCards = [
  {
    title: "Preview Product Updates",
    body: "Preview hardware and app updates before launch.",
  },
  {
    title: "Join Prototype Feedback Rounds",
    body: "Help validate real-world posture experiences.",
  },
  {
    title: "Influence Launch Priorities",
    body: "Share what feels useful, clear, or missing.",
  },
];

const currentStage = [
  "Hardware Prototype",
  "Companion App",
  "Community Testing",
];

function EarlyAccessCommunity() {
  return (
    <section className="community-section" id="community">
      <div className="community-content">
        <div className="community-heading">
          <p className="eyebrow">Early Access Community</p>
          <h2>Help shape Reaxis before launch.</h2>
          <p>
            Join the first community testing a calmer way to build posture
            awareness.
          </p>
        </div>

        <div className="community-card-grid">
          {communityCards.map((card) => (
            <article className="community-card" key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>

        <div className="community-status" aria-label="Current Reaxis stage">
          <span>Current Stage</span>
          <div className="community-status-items">
            {currentStage.map((stage, index) => (
              <p
                className={index === currentStage.length - 1 ? "is-next" : ""}
                key={stage}
              >
                {index === currentStage.length - 1 ? "→" : "✓"} {stage}
              </p>
            ))}
          </div>
        </div>

        <form className="community-form">
          <input type="email" placeholder="Enter your email" aria-label="Email" />
          <button type="button">Join Early Access</button>
        </form>
      </div>
    </section>
  );
}

export default EarlyAccessCommunity;
