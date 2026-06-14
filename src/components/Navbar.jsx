// Navbar gives visitors quick access to the major product sections.
function Navbar() {
  return (
    <header className="navbar">
      <a className="navbar-logo" href="#hero" aria-label="Reaxis home">
        <span className="logo-mark" />
        Reaxis
      </a>

      <nav className="navbar-links" aria-label="Primary navigation">
        <a href="#wearing">Features</a>
        <a href="#hardware">Hardware</a>
        <a href="#app">App</a>
        <a href="#waitlist">About</a>
      </nav>

      <a className="navbar-cta" href="#waitlist">
        Join Waitlist
      </a>
    </header>
  );
}

// export default makes this component available to import in App.jsx.
export default Navbar;
