import React from "react";
import { Link } from "react-router-dom";
import { FaLinkedinIn } from "react-icons/fa";
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const HomeFooter = () => {
  const handleAnchorClick = (e, selector) => {
    e.preventDefault();
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="ap-footer">
      <div className="ap-footer-glow" aria-hidden="true" />
      <div className="container ap-footer-container">
        <div className="row ap-footer-top">
          <div className="col-lg-4 col-md-12 mb-5 mb-lg-0 ap-footer-col">
            <Link to="/" className="ap-footer-logo" aria-label="Aperra Solutions">
              <img
                src="/assets/images/logo/logo-light.png"
                alt="Aperra Solutions"
              />
            </Link>
            <p className="ap-footer-bio">
              Engineering high-craft web platforms, fluid mobile apps, and
              performance-driven digital growth systems for ambitious brands.
            </p>
            <div className="ap-footer-social-row">
              <a
                href="https://www.linkedin.com/company/aperra-solutions/"
                target="_blank"
                rel="noopener noreferrer"
                className="ap-footer-social-btn"
                aria-label="Aperra Solutions on LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <Link to="/contact" className="ap-footer-mini-cta">
                <span>Start a Project</span>
                <FiArrowUpRight />
              </Link>
            </div>
          </div>

          <div className="col-lg-2 col-md-4 col-sm-6 mb-4 mb-md-0 ap-footer-col">
            <h4 className="ap-footer-heading">Services</h4>
            <ul className="ap-footer-links">
              <li>
                <Link to="/web-devlopment">Web Development</Link>
              </li>
              <li>
                <Link to="/mobile-app-devlopment">Mobile Apps</Link>
              </li>
              <li>
                <Link to="/digital-marketing">Digital Marketing</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-4 col-sm-6 mb-4 mb-md-0 ap-footer-col">
            <h4 className="ap-footer-heading">Explore</h4>
            <ul className="ap-footer-links">
              <li>
                <a
                  href="#portfolio"
                  onClick={(e) => handleAnchorClick(e, "#portfolio")}
                >
                  Our Work
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  onClick={(e) => handleAnchorClick(e, "#process")}
                >
                  Process
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleAnchorClick(e, "#about")}
                >
                  About Us
                </a>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-4 ap-footer-col">
            <h4 className="ap-footer-heading">Get in Touch</h4>
            <ul className="ap-footer-contact-list">
              <li>
                <a href="mailto:hello@aperasoftwares.com">
                  <span className="ap-footer-contact-icon">
                    <FiMail />
                  </span>
                  <span>hello@aperasoftwares.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+918788241970">
                  <span className="ap-footer-contact-icon">
                    <FiPhone />
                  </span>
                  <span>+91 87882 41970</span>
                </a>
              </li>
              <li>
                <div className="ap-footer-address">
                  <span className="ap-footer-contact-icon">
                    <FiMapPin />
                  </span>
                  <span>
                    21 Diwan Layout, Manewada, Tata Chowk, Nagpur 440027,
                    Maharashtra, India
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="ap-footer-bottom">
          <p className="ap-footer-copy">
            Copyright &copy; 2026 Aperra Solutions. All rights reserved.
          </p>
          <div className="ap-footer-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-condition">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default HomeFooter;
