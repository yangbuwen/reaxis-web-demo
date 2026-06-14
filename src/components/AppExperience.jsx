import appHomeImage from "../assets/app-home.png";
import appDataImage from "../assets/app-data.png";
import appExerciseImage from "../assets/app-exercise.png";
import appConsultationImage from "../assets/app-consultation.png";

const appScreens = [
  {
    label: "Dashboard",
    description: "Daily posture status, coach prompts, and session summaries in one calm overview.",
    image: appHomeImage,
  },
  {
    label: "Progress Tracking",
    description: "Trend data helps users understand posture patterns across work and study sessions.",
    image: appDataImage,
  },
  {
    label: "Exercise Guidance",
    description: "Personalized routines turn posture feedback into clear recovery actions.",
    image: appExerciseImage,
  },
  {
    label: "Expert Consultation",
    description: "Professional support connects users with guidance when deeper help is needed.",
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
        <p className="eyebrow">AI Coaching Platform</p>
        <h2>From posture signals to guided health habits.</h2>
        <p>
          The companion platform turns wearable data into coaching, progress
          visibility, exercise guidance, and expert support.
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

      <div className="app-screen-grid">
        {appScreens.map((screen) => (
          <article className="app-screen-card" key={screen.label}>
            <div className="app-screen-visual">
              <img src={screen.image} alt={`${screen.label} app screen`} />
            </div>
            <div className="app-screen-copy">
              <h3>{screen.label}</h3>
              <p>{screen.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// export default makes this component available to import in App.jsx.
export default AppExperience;
