import "./navbar.css";
import logo from "../assets/Nalivance Black Logo.svg";
import React, { useState } from "react";
import { Link } from "react-scroll";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-div">

      <div className="navbar-logo">
        <img src={logo} alt="Nalivance Logo" />
      </div>

      <div className="navbar-div-right">

        <nav className={menuOpen ? "nav-open" : ""}>
          <ul>
            <li>
              <Link to="footer-element" smooth duration={500} spy
                activeClass="active-link" offset={-90}
                className="nav-link" onClick={closeMenu}>
                HOME
              </Link>
            </li>
            <li>
              <Link to="services" smooth duration={500} spy
                activeClass="active-link" offset={-60}
                className="nav-link" onClick={closeMenu}>
                SERVICES
              </Link>
            </li>
            <li>
              <Link to="portfolio" smooth duration={500} spy
                activeClass="active-link" offset={-90}
                className="nav-link" onClick={closeMenu}>
                PORTFOLIO
              </Link>
            </li>
            <li>
              <Link to="methodology" smooth duration={500} spy
                activeClass="active-link" offset={-90}
                className="nav-link" onClick={closeMenu}>
                APPROACH
              </Link>
            </li>
            <li>
              <Link to="about" smooth duration={500} spy
                activeClass="active-link" offset={-50}
                className="nav-link" onClick={closeMenu}>
                ABOUT
              </Link>
            </li>

            <li className="mobile-contact-link">
              <Link to="contact-element" smooth duration={500}
                offset={-90} className="nav-link" onClick={closeMenu}>
                CONTACT
              </Link>
            </li>
          </ul>
        </nav>

        <Link to="contact-element" smooth duration={500} offset={-90} className="contact-btn-link">
          <button id="contact-btn">
            CONTACT <span className="contact-arrow">→</span>
          </button>
        </Link>

        <button
          className="hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span className={`ham-line ${menuOpen ? "open" : ""}`} />
          <span className={`ham-line ${menuOpen ? "open" : ""}`} />
          <span className={`ham-line ${menuOpen ? "open" : ""}`} />
        </button>

      </div>

    </header>
  );
};

export default Navbar;