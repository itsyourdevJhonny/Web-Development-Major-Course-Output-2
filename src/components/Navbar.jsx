import "../styles/navbar.css";

function Navbar() {

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="navbar">
      <div
        className="logo"
        onClick={() => scrollToSection("home")}
      >
        PowerfulWizards
      </div>

      <ul className="nav-links">
        <li onClick={() => scrollToSection("home")}>
          Home
        </li>

        <li onClick={() => scrollToSection("activities")}>
          Activities
        </li>

        <li onClick={() => scrollToSection("about")}>
          About
        </li>
      </ul>

      <button
        className="nav-btn"
        onClick={() => scrollToSection("activities")}
      >
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;