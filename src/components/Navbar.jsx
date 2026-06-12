// Navbar gives visitors quick access to the major product sections.
function Navbar() {
  return (
    <header className="navbar">
      <a className="navbar-logo" href="#top" aria-label="Reaxis home">
        <span className="logo-mark" />
        Reaxis
      </a>

      <nav className="navbar-links" aria-label="Primary navigation">
        <a href="#features">Features</a>
        <a href="#hardware">Hardware</a>
        <a href="#app">App</a>
        <a href="#about">About</a>
      </nav>

      <a className="navbar-cta" href="#waitlist">
        Join Waitlist
      </a>
    </header>
  );
}

// export default makes this component available to import in App.jsx.
export default Navbar;