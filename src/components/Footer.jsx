// Footer closes the site with brand context and contact information.
function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-content">
        <div>
          <a className="footer-logo" href="#top">
            <span className="logo-mark" />
            Reaxis
          </a>
          <p>
            AI-powered posture health coaching for people building healthier
            digital habits.
          </p>
        </div>

        <div className="footer-contact">
          <span>Contact</span>
          <a href="mailto:hello@reaxis.ai">hello@reaxis.ai</a>
        </div>
      </div>

      <div className="footer-bottom">© 2026 Reaxis. All rights reserved.</div>
    </footer>
  );
}

// export default makes this component available to import in App.jsx.
export default Footer;