// Import the main wearing image for the lifestyle product moment.
import wearingImage from "../assets/wearing-main.png";

// This component shows how Reaxis fits naturally into everyday life.
function WearingExperience() {
  return (
    <section className="wearing-section" id="wearing">
      <div className="wearing-content">
        <div className="wearing-visual">
          <img
            src={wearingImage}
            alt="Person comfortably wearing Reaxis in everyday life"
          />
        </div>

        <div className="wearing-copy">
          <h2>Comfort that disappears into your day.</h2>
          <p>
            Reaxis rests comfortably behind the ear and along the neck, quietly
            guiding posture throughout work, study, and everyday life.
          </p>

          <p className="wearing-note">Designed to be felt only when needed.</p>
        </div>
      </div>
    </section>
  );
}

// export default makes this component available to import in App.jsx.
export default WearingExperience;
