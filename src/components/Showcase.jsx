// Import product images from the assets folder so Vite can optimize them.
import deviceSingleImage from "../assets/reaxis-device-single.jpg";
import deviceMainImage from "../assets/reaxis-device-main.png";
import explodedImage from "../assets/reaxis-exploded.png";

const hardwareFeatures = [
  "Dual-point posture sensing",
  "Real-time haptic feedback",
  "Lightweight ergonomic form",
];

// This component presents the Reaxis hardware and internal engineering story.
function Showcase() {
  return (
    <section className="section showcase-section">
      <div className="section-header">
        <p className="eyebrow">Hardware</p>
        <h2>Built for all-day posture awareness</h2>
        <p>
          A discreet wearable designed to help users understand posture patterns
          without interrupting their day.
        </p>
      </div>

      <div className="hardware-showcase">
        <article className="product-panel product-panel-large">
          <img src={deviceSingleImage} alt="Single Reaxis wearable product" />
        </article>

        <article className="product-panel">
          <img src={deviceMainImage} alt="Complete Reaxis product render" />
        </article>
      </div>

      <div className="feature-card-grid">
        {hardwareFeatures.map((feature) => (
          <article className="feature-card" key={feature}>
            <div className="feature-dot" />
            <h3>{feature}</h3>
          </article>
        ))}
      </div>

      <div className="technology-panel">
        <div className="technology-copy">
          <p className="eyebrow">Engineering</p>
          <h2>Designed From The Inside Out</h2>
          <p>
            Every component is engineered to support accurate sensing,
            comfortable wearing, and long-term posture improvement.
          </p>
        </div>

        <div className="technology-image">
          <img src={explodedImage} alt="Exploded view of Reaxis hardware" />
        </div>
      </div>
    </section>
  );
}

// export default makes this component available to import in App.jsx.
export default Showcase;