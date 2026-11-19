import React, { useState, useEffect } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenuClick = (id) => {
    setActiveSection(id);

    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    const navbar = document.getElementById("navbarNav");

    if (navbar.classList.contains("show")) {
      navbar.classList.remove("show");
    }
  };

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark fixed-top ${
        isScrolled ? "navbar-scroll" : "navbar-transparent"
      }`}
    >
      <div className="container">
        {/* Logo */}

        <a
          href="#about"
          className="navbar-brand fw-bold"
          onClick={(e) => {
            e.preventDefault();
            handleMenuClick("about");
          }}
        >
          <span className="text-purple">&lt;</span>
          Manoj
          <span className="text-purple">/</span>
          Bhosale
          <span className="text-purple">&gt;</span>
        </a>

        {/* Mobile Toggle */}

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            {menuItems.map((item) => (
              <li className="nav-item" key={item.id}>
                <button
                  className={`nav-link btn border-0 ${
                    activeSection === item.id ? "active-link" : ""
                  }`}
                  onClick={() => handleMenuClick(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Social Icons */}

          <div className="d-flex gap-3">
            <a
              href="https://github.com/manojbhosale007"
              target="_blank"
              rel="noreferrer"
              className="social-icon"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="social-icon"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
