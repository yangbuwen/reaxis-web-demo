// Waitlist is a front-end-only signup section for early access interest.
function Waitlist() {
  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-content">
        <div className="waitlist-header">
          <p className="eyebrow">Early Access</p>
          <h2>Join the Reaxis Waitlist</h2>
          <p>
            Improve posture with AI-powered wearable coaching designed for daily
            screen time, healthier habits, and long-term body awareness.
          </p>
        </div>

        <div className="waitlist-action">
          <form className="waitlist-form">
            <input type="email" placeholder="Enter your email" aria-label="Email" />
            <button type="button">Join Waitlist</button>
          </form>

          <span className="trust-text">No spam. Early access updates only.</span>
        </div>
      </div>
    </section>
  );
}

// export default makes this component available to import in App.jsx.
export default Waitlist;
