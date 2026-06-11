// Import the hero image from the assets folder so Vite can bundle it.
import heroWearImage from "../assets/reaxis-hero-wear.jpg";

// This component contains the full hero section at the top of the page.
function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-copy">
          <p className="eyebrow">Reaxis AI Posture Health Wearable</p>
          <h1>
            Realign Your Posture.
            <br />
            Rebalance Your Life.
          </h1>
          <p className="hero-description">
            Reaxis is an AI-powered posture health wearable that detects forward
            head posture, gives real-time feedback, and helps users build
            healthier digital habits.
          </p>
          <a className="cta-button" href="/">
            Get Early Access
          </a>
        </div>

        <div className="hero-visual">
          <img
            src={heroWearImage}
            alt="Person wearing the Reaxis posture health wearable"
          />
        </div>
      </div>
    </section>
  );
}

// export default lets App.jsx import this component with any name it chooses.
export default Hero;