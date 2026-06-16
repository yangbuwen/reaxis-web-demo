const founderParagraphs = [
  "Reaxis began as a personal question: why do so many people only notice posture problems after discomfort becomes chronic?",
  "As someone spending years in front of screens, I found that awareness was rarely the problem. Consistency was.",
  "People know they should sit better. But habits are difficult to change.",
  "That insight led to years of experimentation with wearable sensing, behavior design, and recovery-focused experiences.",
];

function FounderVision() {
  return (
    <section className="founder-section">
      <div className="founder-content founder-content-editorial">
        <div className="founder-heading">
          <p className="eyebrow">Founder Vision</p>
          <h2>Why We Started Reaxis</h2>
        </div>

        <div className="founder-narrative">
          {founderParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <strong>Reaxis is the result of that journey.</strong>
        </div>
      </div>
    </section>
  );
}

export default FounderVision;
