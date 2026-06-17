// Import the product render from the assets folder so Vite can bundle it.
import heroProductImage from "../assets/reaxis-device-main-optimized.png";

// This component contains the full hero section at the top of the page.
function Hero() {
  return (
    <section className="hero-section" id="hero">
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
          <a className="cta-button" href="#community">
            Get Early Access
          </a>
        </div>

        <div className="hero-visual">
          <img
            src={heroProductImage}
            alt="Reaxis posture health wearable product render"
            width="1600"
            height="900"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}

// export default lets App.jsx import this component with any name it chooses.
export default Hero;
