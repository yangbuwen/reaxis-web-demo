const communityCards = [
  {
    title: "Early Product Access",
    body: "Preview new features, app experiences, and hardware concepts before public release.",
  },
  {
    title: "Prototype Testing",
    body: "Participate in future testing programs and help validate real-world posture experiences.",
  },
  {
    title: "Direct Feedback Channel",
    body: "Share ideas and feedback directly with the founder as Reaxis evolves.",
  },
  {
    title: "Founding Member Recognition",
    body: "Become part of the first community helping shape the future of posture health.",
  },
];

function EarlyAccessCommunity() {
  return (
    <section className="community-section" id="community">
      <div className="community-content">
        <div className="community-heading">
          <p className="eyebrow">Founding Member Program</p>
          <h2>Help Shape the Future of Posture Health</h2>
          <p>
            Founding members receive early access to product updates, prototype
            testing opportunities, and the chance to influence future product
            decisions.
          </p>
        </div>

        <div className="community-card-grid">
          {communityCards.map((card) => (
            <article className="community-card" key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EarlyAccessCommunity;
