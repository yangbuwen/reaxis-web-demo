// This component contains the full hero section at the top of the page.
function Hero() {
  return (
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
          An AI-powered wearable system that helps users improve posture through
          real-time monitoring and personalized coaching.
        </p>
        <a className="cta-button" href="/">
          Join Waitlist
        </a>
      </div>
    </section>
  );
}

// export default lets App.jsx import this component with any name it chooses.
export default Hero;