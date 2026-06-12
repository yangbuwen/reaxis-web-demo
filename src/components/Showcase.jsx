// Import the exploded product view from the assets folder so Vite can optimize it.
import explodedImage from "../assets/reaxis-exploded.png";

// This component presents the Reaxis engineering story.
function Showcase() {
  return (
    <section className="section showcase-section" id="hardware">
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
