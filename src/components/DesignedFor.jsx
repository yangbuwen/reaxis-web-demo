const audiences = [
  "Remote Workers",
  "Students",
  "Creators",
  "Developers",
  "Designers",
  "Gamers",
];

function DesignedFor() {
  return (
    <section className="cred-section designed-section">
      <div className="designed-content">
        <div className="designed-copy">
          <p className="eyebrow">Designed For</p>
          <h2>Built for people who live through screens.</h2>
        </div>

        <div className="audience-grid" aria-label="Reaxis target users">
          {audiences.map((audience) => (
            <span key={audience}>{audience}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DesignedFor;
