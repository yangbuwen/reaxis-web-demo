import appHomeImage from "../assets/app-home-optimized.png";
import appDataImage from "../assets/app-data-optimized.png";
import appExerciseImage from "../assets/app-exercise-optimized.png";
import appConsultationImage from "../assets/app-consultation-optimized.png";

const featureBlocks = [
  {
    label: "Progress Tracking",
    description: "Trend data shows how posture patterns change over time.",
    image: appDataImage,
  },
  {
    label: "Exercise Guidance",
    description: "Short routines turn feedback into clear recovery actions.",
    image: appExerciseImage,
  },
  {
    label: "Expert Consultation",
    description: "Professional support is available when deeper guidance is needed.",
    image: appConsultationImage,
  },
];

const productLoop = [
  "Detect posture",
  "Record data",
  "Recommend exercises",
  "Connect with experts",
];

// This component shows how the mobile app completes the Reaxis product loop.
function AppExperience() {
  return (
    <section className="section app-experience-section" id="app">
      <div className="section-header">
        <p className="eyebrow">App Experience</p>
        <h2>Signals become simple next steps.</h2>
        <p>
          The companion app turns posture signals into actions users can
          understand, track, and follow.
        </p>
      </div>

      <div className="app-loop">
        {productLoop.map((step, index) => (
          <div className="loop-step" key={step}>
            <span>{step}</span>
            {index < productLoop.length - 1 && <strong>→</strong>}
          </div>
        ))}
      </div>

      <div className="app-product-layout">
        <article className="app-primary-screen">
          <div className="app-primary-visual">
            <img
              src={appHomeImage}
              alt="Home Dashboard app screen"
              width="520"
              height="1056"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="app-primary-copy">
            <h3>Home Dashboard</h3>
            <p>Daily posture status and coaching prompts in one calm overview.</p>
          </div>
        </article>

        <div className="app-feature-list">
          {featureBlocks.map((feature) => (
            <article className="app-feature-block" key={feature.label}>
              <div className="app-feature-preview">
                <img
                  src={feature.image}
                  alt={`${feature.label} app preview`}
                  width="520"
                  height="1056"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div>
                <h3>{feature.label}</h3>
                <p>{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// export default makes this component available to import in App.jsx.
export default AppExperience;
