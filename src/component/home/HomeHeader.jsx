import React, { useEffect, useState } from "react";
import { Link, useHistory, useLocation } from "react-router-dom";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#service" },
  { label: "Projects", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

const HomeHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const history = useHistory();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setMenuOpen(false);

    const isHome = location.pathname === "/" || location.pathname === "";
    if (!isHome) {
      history.push("/");
      if (href !== "#top") {
        setTimeout(() => {
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 120);
      }
      return;
    }

    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`ap-header ${scrolled ? "ap-header--scrolled" : ""}`}
      data-hero-nav
    >
      <div className="ap-header-inner">
        <Link
          to="/"
          className="ap-header-logo"
          aria-label="Aperra Solutions Home"
        >
          <img
            src="/assets/images/logo/logo-light.png"
            alt="Aperra Solutions"
          />
        </Link>

        <nav
          className="ap-header-nav d-none d-lg-flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="ap-nav-link"
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ap-header-actions">
          <Link to="/contact" className="ap-header-cta d-none d-sm-inline-flex">
            <span>Start a Project</span>
            <FiArrowUpRight />
          </Link>
          <button
            type="button"
            className="ap-mobile-toggle d-lg-none"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <div className={`ap-mobile-drawer ${menuOpen ? "is-open" : ""}`}>
        <div className="ap-mobile-drawer-links">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="ap-mobile-link"
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/contact"
            className="ap-mobile-cta"
            onClick={() => setMenuOpen(false)}
          >
            <span>Start a Project</span>
            <FiArrowUpRight />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default HomeHeader;
