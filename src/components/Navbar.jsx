// Navbar gives visitors quick access to the major product sections.
function Navbar() {
  const scrollToSection = (event, id) => {
    const section = document.getElementById(id);

    if (!section) {
      return;
    }

    event.preventDefault();

    const navOffset = 0;
    const y = section.getBoundingClientRect().top + window.scrollY - navOffset;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });

    window.history.pushState(null, "", `#${id}`);
  };

  return (
    <header className="navbar">
      <a className="navbar-logo" href="#hero" aria-label="Reaxis home">
        <span className="logo-mark" />
        Reaxis
      </a>

      <nav className="navbar-links" aria-label="Primary navigation">
        <a href="#hardware" onClick={(event) => scrollToSection(event, "hardware")}>
          Hardware
        </a>
        <a href="#app" onClick={(event) => scrollToSection(event, "app")}>
          App
        </a>
        <a href="#founder" onClick={(event) => scrollToSection(event, "founder")}>
          Vision
        </a>
        <a href="#research" onClick={(event) => scrollToSection(event, "research")}>
          Research
        </a>
        <a href="#building" onClick={(event) => scrollToSection(event, "building")}>
          Timeline
        </a>
      </nav>

      <a
        className="navbar-cta"
        href="#community"
        onClick={(event) => scrollToSection(event, "community")}
      >
        Early Access
      </a>
    </header>
  );
}

// export default makes this component available to import in App.jsx.
export default Navbar;
