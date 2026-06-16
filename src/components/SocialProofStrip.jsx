const proofKeywords = [
  "Posture intelligence",
  "Daily wear comfort",
  "AI coaching",
  "Haptic guidance",
  "Built for launch",
];

function SocialProofStrip() {
  return (
    <section className="proof-strip" aria-label="Reaxis credibility signals">
      <div className="proof-strip-content">
        {proofKeywords.map((keyword) => (
          <span key={keyword}>{keyword}</span>
        ))}
      </div>
    </section>
  );
}

export default SocialProofStrip;
