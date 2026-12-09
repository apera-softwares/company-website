import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowRight, FiArrowUpRight, FiGrid } from "react-icons/fi";
import { projectsList, tabs } from "../../elements/portfolio/data";

gsap.registerPlugin(ScrollTrigger);

const FILTER_TABS = ["All", ...tabs];

const HomePortfolioSection = () => {
  const [activeTab, setActiveTab] = useState("All");
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const tabRefs = useRef({});
  const indicatorRef = useRef(null);
  const hasInteractedRef = useRef(false);

  const visibleProjects =
    activeTab === "All"
      ? projectsList
      : projectsList.filter((project) => project.category === activeTab);

  // Slide active filter pill indicator smoothly with GSAP
  useLayoutEffect(() => {
    const activeBtn = tabRefs.current[activeTab];
    const indicator = indicatorRef.current;
    if (!activeBtn || !indicator) return;

    gsap.to(indicator, {
      x: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      duration: 0.45,
      ease: "power3.out",
    });
  }, [activeTab]);

  // Keep indicator aligned on resize
  useEffect(() => {
    const handleResize = () => {
      const activeBtn = tabRefs.current[activeTab];
      const indicator = indicatorRef.current;
      if (!activeBtn || !indicator) return;
      gsap.set(indicator, {
        x: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeTab]);

  // Two-column ScrollTrigger batch reveals + subtle background parallax
  useEffect(() => {
    if (!gridRef.current) return undefined;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".ap-adv-card");
      if (!cards.length) return;

      if (prefersReducedMotion) {
        gsap.set(cards, { clearProps: "all", opacity: 1, y: 0, scale: 1 });
        return;
      }

      if (hasInteractedRef.current) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
            overwrite: true,
          }
        );
      } else {
        gsap.set(cards, { y: 38, opacity: 0, scale: 0.97 });

        ScrollTrigger.batch(cards, {
          start: "top 92%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.85,
              stagger: 0.14,
              ease: "power3.out",
              overwrite: true,
            });
          },
        });
      }

      if (window.innerWidth >= 992) {
        cards.forEach((card) => {
          const bg = card.querySelector(".ap-project-bg");
          if (!bg) return;
          gsap.fromTo(
            bg,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      }
    }, gridRef);

    const refreshId = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 60);

    return () => {
      clearTimeout(refreshId);
      ctx.revert();
    };
  }, [activeTab]);

  const handleTabClick = (tab) => {
    hasInteractedRef.current = true;
    setActiveTab(tab);
  };

  return (
    <section
      ref={sectionRef}
      className="ap-section ap-portfolio-section"
      id="portfolio"
    >
      <div className="container-fluid ap-portfolio-wide-container">
        <div className="ap-section-head ap-section-head--split" data-reveal>
          <div className="ap-portfolio-head-copy">
            <span className="ap-eyebrow">
              <FiGrid className="mr-2" />
              SELECTED WORK
            </span>
            <h2 className="ap-section-title">
              Products Engineered for Real Impact
            </h2>
            <p className="ap-section-lead">
              Explore our web platforms and mobile applications—hover any card
              to preview deliverables or open the full case study.
            </p>
          </div>

          <div className="ap-portfolio-controls">
            <div className="ap-portfolio-count">
              <strong>{String(visibleProjects.length).padStart(2, "0")}</strong>
              <span>Case Studies</span>
            </div>

            <div
              className="ap-filter-pills"
              role="tablist"
              aria-label="Project Categories"
            >
              <span
                ref={indicatorRef}
                className="ap-filter-indicator"
                aria-hidden="true"
              />
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab}
                  ref={(el) => {
                    tabRefs.current[tab] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={`ap-filter-btn ${
                    activeTab === tab ? "is-active" : ""
                  }`}
                  onClick={() => handleTabClick(tab)}
                >
                  {tab === "All" ? "All Work" : `${tab} Apps`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div ref={gridRef} className="ap-two-col-grid">
          {visibleProjects.map((project, index) => {
            const cleanTitle = project.title.trim();
            const frameType = project.frameType || "web";

            return (
              <Link
                key={`${activeTab}-${project.url}`}
                to={project.url}
                className="ap-project-card ap-adv-card"
                aria-label={`${cleanTitle} — ${project.categoryLabel}`}
              >
                {/* Softly blurred ambient backdrop derived from project visual */}
                <div
                  className="ap-project-bg"
                  style={{
                    backgroundImage: `url("${encodeURI(project.image)}")`,
                  }}
                />
                <div className="ap-project-scrim" />
                <div className="ap-card-sheen" aria-hidden="true" />

                {/* Architectural Corner Brackets */}
                <span className="ap-card-corner ap-card-corner--tl" aria-hidden="true" />
                <span className="ap-card-corner ap-card-corner--tr" aria-hidden="true" />
                <span className="ap-card-corner ap-card-corner--bl" aria-hidden="true" />
                <span className="ap-card-corner ap-card-corner--br" aria-hidden="true" />

                {/* Top Metadata Bar */}
                <div className="ap-project-top">
                  <div className="ap-project-badges">
                    <span className="ap-project-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {project.client && (
                      <span className="ap-project-client-tag">
                        {project.client}
                      </span>
                    )}
                  </div>
                  <span
                    className={`ap-project-pill ${
                      project.status ? "is-dev" : ""
                    }`}
                  >
                    <span className="ap-project-pill-dot" />
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Curated Visual Mockup Stage */}
                <div className="ap-project-stage">
                  {frameType === "mobile-portrait" ||
                  frameType === "portrait-posters" ? (
                    <div
                      className={`ap-stage-phones ${
                        project.secondaryImage ? "is-dual" : "is-single"
                      } ${
                        frameType === "portrait-posters" ? "is-poster" : ""
                      }`}
                    >
                      {project.secondaryImage && (
                        <div className="ap-stage-phone ap-stage-phone--secondary">
                          {frameType !== "portrait-posters" && (
                            <span
                              className="ap-stage-phone-notch"
                              aria-hidden="true"
                            />
                          )}
                          <img
                            src={encodeURI(project.secondaryImage)}
                            alt={`${cleanTitle} screen preview`}
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="ap-stage-phone ap-stage-phone--primary">
                        {frameType !== "portrait-posters" && (
                          <span
                            className="ap-stage-phone-notch"
                            aria-hidden="true"
                          />
                        )}
                        <img
                          src={encodeURI(project.image)}
                          alt={cleanTitle}
                          loading="lazy"
                        />
                      </div>
                    </div>
                  ) : frameType === "app-showcase" ? (
                    <div className="ap-stage-showcase">
                      <img
                        src={encodeURI(project.image)}
                        alt={cleanTitle}
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="ap-stage-browser">
                      <div className="ap-stage-browser-bar" aria-hidden="true">
                        <div className="ap-stage-browser-dots">
                          <span />
                          <span />
                          <span />
                        </div>
                        {project.domain && (
                          <span className="ap-stage-browser-url">
                            {project.domain}
                          </span>
                        )}
                      </div>
                      <div className="ap-stage-browser-viewport">
                        <img
                          src={encodeURI(project.image)}
                          alt={cleanTitle}
                          loading="lazy"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Frosted Glass Dock with Hover Details */}
                <div className="ap-project-dock ap-adv-dock">
                  <div className="ap-project-dock-head">
                    <div className="ap-project-meta">
                      <h3 className="ap-project-title">{cleanTitle}</h3>
                      <span className="ap-project-sub">
                        {project.category === "Web"
                          ? "Web Platform"
                          : "Mobile Application"}
                      </span>
                    </div>
                    <span className="ap-project-arrow" aria-hidden="true">
                      <FiArrowUpRight />
                    </span>
                  </div>

                  <div className="ap-project-hover-details">
                    <div className="ap-project-hover-inner">
                      <p className="ap-project-summary">{project.summary}</p>
                      <div className="ap-project-hover-foot">
                        <div className="ap-project-tags">
                          {(project.tags || []).map((tag) => (
                            <span key={tag} className="ap-project-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="ap-project-cta-text">
                          <span>Explore Case Study</span>
                          <FiArrowRight />
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="ap-project-dock-line" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomePortfolioSection;
