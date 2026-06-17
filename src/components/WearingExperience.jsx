// Import the main wearing image for the lifestyle product moment.
import wearingImage from "../assets/wearing-main-optimized.jpg";

// This component shows how Reaxis fits naturally into everyday life.
function WearingExperience() {
  return (
    <section className="wearing-section" id="hardware">
      <div className="wearing-content">
        <div className="wearing-visual">
          <img
            src={wearingImage}
            alt="Person comfortably wearing Reaxis in everyday life"
            width="900"
            height="600"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="wearing-copy">
          <p className="eyebrow">Hardware</p>
          <h2>Comfort that disappears into your day.</h2>
          <p>
            A lightweight posture wearable that sits close to the body and
            gives subtle feedback only when alignment starts to drift.
          </p>

          <p className="wearing-note">Quiet by default. Useful at the right moment.</p>
        </div>
      </div>
    </section>
  );
}

// export default makes this component available to import in App.jsx.
export default WearingExperience;
