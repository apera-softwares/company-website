import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowUpRight } from "react-icons/fi";
import { projectsList, tabs } from "../../elements/portfolio/data";

gsap.registerPlugin(ScrollTrigger);

const FILTER_TABS = ["All", ...tabs];

const HomePortfolioSection = () => {
  const [activeTab, setActiveTab] = useState("All");
  const gridRef = useRef(null);
  const hasInteractedRef = useRef(false);

  const filteredProjects =
    activeTab === "All"
      ? projectsList
      : projectsList.filter((project) => project.category === activeTab);

  useEffect(() => {
    if (!gridRef.current) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".ap-project-card");
      if (!cards.length) return;

      if (prefersReducedMotion) {
        gsap.set(cards, { clearProps: "all", opacity: 1, y: 0, scale: 1 });
        return;
      }

      if (hasInteractedRef.current) {
        gsap.fromTo(
          cards,
          { y: 26, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.07,
            ease: "power3.out",
            overwrite: true,
          }
        );
        ScrollTrigger.refresh();
        return;
      }

      gsap.set(cards, { y: 34, opacity: 0, scale: 0.98 });

      ScrollTrigger.batch(cards, {
        start: "top 94%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.84,
            stagger: 0.12,
            ease: "power3.out",
            overwrite: true,
          });
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, [activeTab]);

  const handleTabClick = (tab) => {
    hasInteractedRef.current = true;
    setActiveTab(tab);
  };

  return (
    <section className="ap-section ap-portfolio-section" id="portfolio">
      <div className="container">
        <div className="ap-section-head ap-section-head--split" data-reveal>
          <div>
            <span className="ap-eyebrow">SELECTED WORK</span>
            <h2 className="ap-section-title">
              Products Engineered for Real Impact
            </h2>
          </div>
          <div className="ap-portfolio-controls">
            <p className="ap-section-lead">
              Explore web platforms and mobile applications crafted for
              startups, marketplaces, and growing enterprises.
            </p>
            <div
              className="ap-filter-pills"
              role="tablist"
              aria-label="Project Categories"
            >
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={`ap-filter-btn ${
                    activeTab === tab ? "is-active" : ""
                  }`}
                  onClick={() => handleTabClick(tab)}
                >
                  {tab === "All" ? "All Work" : `${tab} Projects`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div ref={gridRef} className="row ap-portfolio-grid">
          {filteredProjects.map((project, index) => (
            <div
              key={`${activeTab}-${project.url}`}
              className="col-lg-6 col-md-6 mb-4"
            >
              <Link
                to={project.url}
                className="ap-project-card"
                aria-label={`${project.title.trim()} — ${project.categoryLabel}`}
              >
                <div
                  className="ap-project-bg"
                  style={{
                    backgroundImage: `url("${encodeURI(project.image)}")`,
                  }}
                />
                <div className="ap-project-scrim" />

                <div className="ap-project-top">
                  <span className="ap-project-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="ap-project-pill">{project.categoryLabel}</span>
                </div>

                <div className="ap-project-body">
                  <div className="ap-project-meta">
                    <h3 className="ap-project-title">{project.title.trim()}</h3>
                    <span className="ap-project-cta-label">View Case Study</span>
                  </div>
                  <span className="ap-project-arrow" aria-hidden="true">
                    <FiArrowUpRight />
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomePortfolioSection;
