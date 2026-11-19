import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const menuItems = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "work" },
    { name: "Education", id: "education" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <footer className="footer-section">
      <div className="container">
        {/* Logo */}

        <h2 className="footer-logo">
          Manoj <span>Bhosale</span>
        </h2>

        {/* Navigation */}

        <ul className="nav justify-content-center mt-4">
          {menuItems.map((item) => (
            <li className="nav-item" key={item.id}>
              <button
                className="nav-link footer-link border-0 bg-transparent"
                onClick={() => handleScroll(item.id)}
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>

        {/* Social Icons */}

        <div className="d-flex justify-content-center gap-4 mt-4">
          <a
            href="https://github.com/manojbhosale007"
            target="_blank"
            rel="noreferrer"
            className="social-icon"
          >
            <FaGithub size={24} />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="social-icon"
          >
            <FaLinkedin size={24} />
          </a>

          <a href="#" className="social-icon">
            <FaInstagram size={24} />
          </a>
        </div>

        {/* Copyright */}

        <hr className="footer-divider" />

        <p className="text-center text-secondary mb-0">
          © 2026 <strong>Manoj Bhosale</strong>. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
