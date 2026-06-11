// Import app screen images from the assets folder.
import appHomeImage from "../assets/app-home.png";
import appDataImage from "../assets/app-data.png";
import appConsultationImage from "../assets/app-consultation.png";
import appExerciseImage from "../assets/app-exercise.png";

const appScreens = [
  {
    label: "Home",
    image: appHomeImage,
  },
  {
    label: "Data Recording",
    image: appDataImage,
  },
  {
    label: "Consultation",
    image: appConsultationImage,
  },
  {
    label: "Exercise Plan",
    image: appExerciseImage,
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
    <section className="section app-experience-section">
      <div className="section-header">
        <p className="eyebrow">App Experience</p>
        <h2>Coaching that turns signals into habits</h2>
        <p>
          Reaxis connects wearable sensing with guided insights, exercise plans,
          and expert support.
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
            <img src={screen.image} alt={`${screen.label} app screen`} />
            <h3>{screen.label}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

// export default makes this component available to import in App.jsx.
export default AppExperience;