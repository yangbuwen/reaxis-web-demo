// Import the transparent wearing image for the human product moment.
import wearingImage from "../assets/wearing-transparent.png";

const wearingFeatures = [
  "Lightweight daily wear",
  "Real-time posture feedback",
  "Designed for long study and work sessions",
];

// This component shows how Reaxis fits naturally into everyday life.
function WearingExperience() {
  return (
    <section className="wearing-section" id="wearing">
      <div className="wearing-content">
        <div className="wearing-visual">
          <img src={wearingImage} alt="Person wearing Reaxis in daily life" />
        </div>

        <div className="wearing-copy">
          <p className="eyebrow">Daily Comfort</p>
          <h2>Designed For Daily Wear</h2>
          <p>
            A discreet posture companion that naturally fits into study, work,
            and everyday life.
          </p>

          <ul className="wearing-features">
            {wearingFeatures.map((feature) => (
              <li key={feature}>✓ {feature}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// export default makes this component available to import in App.jsx.
export default WearingExperience;
