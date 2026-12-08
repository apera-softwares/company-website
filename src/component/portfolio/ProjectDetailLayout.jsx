import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollToTop from "react-scroll-up";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
  FiExternalLink,
  FiMaximize2,
  FiSmartphone,
  FiX,
} from "react-icons/fi";
import PageHelmet from "../common/Helmet";
import HomeHeader from "../home/HomeHeader";
import HomeFooter from "../home/HomeFooter";
import { projectsList } from "../../elements/portfolio/data";

gsap.registerPlugin(ScrollTrigger);

const ProjectDetailLayout = ({ project }) => {
  const rootRef = useRef(null);
  const progressBarRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const currentIdx = projectsList.findIndex(
    (item) => item.url === project.url
  );
  const nextProject =
    currentIdx >= 0
      ? projectsList[(currentIdx + 1) % projectsList.length]
      : projectsList[0];

  const caseNumber =
    currentIdx >= 0 ? String(currentIdx + 1).padStart(2, "0") : "01";
  const totalCases = String(projectsList.length).padStart(2, "0");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project.url]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Reading progress hairline
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }

      // Hero reveal timeline
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .fromTo(
          "[data-detail-crumb]",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 }
        )
        .fromTo(
          "[data-detail-line]",
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.12 },
          "-=0.35"
        )
        .fromTo(
          "[data-detail-hero-fade]",
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.78, stagger: 0.1 },
          "-=0.55"
        )
        .fromTo(
          "[data-detail-stat]",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08 },
          "-=0.45"
        );

      // Subtle hero bg ken-burns drift
      gsap.fromTo(
        ".ap-detail-hero-bg",
        { scale: 1.07 },
        { scale: 1, duration: 1.8, ease: "power2.out" }
      );

      // On-scroll reveals
      gsap.utils.toArray("[data-detail-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          }
        );
      });

      // Batch reveals for highlights, tech stack, gallery screens, and footer
      const batchReveal = (selector, opts = {}) => {
        const items = gsap.utils.toArray(selector);
        if (!items.length) return;
        gsap.set(items, {
          y: opts.y ?? 30,
          opacity: 0,
          scale: opts.scale ?? 0.98,
        });
        ScrollTrigger.batch(items, {
          start: "top 92%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: opts.duration ?? 0.8,
              stagger: opts.stagger ?? 0.1,
              ease: "power3.out",
              overwrite: true,
            });
          },
        });
      };

      batchReveal(".ap-detail-highlight-item", { y: 22, stagger: 0.08 });
      batchReveal(".ap-detail-tech-card", { y: 24, stagger: 0.07 });
      batchReveal(".ap-detail-shot", { y: 36, duration: 0.86, stagger: 0.12 });
      batchReveal(".ap-footer-col", { y: 24, duration: 0.75, stagger: 0.1 });

      // Next case study banner reveal
      gsap.fromTo(
        ".ap-detail-next-card",
        { y: 32, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ap-detail-next-card",
            start: "top 92%",
            once: true,
          },
        }
      );
    }, rootRef);

    const handleRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleRefresh);

    return () => {
      window.removeEventListener("load", handleRefresh);
      ctx.revert();
    };
  }, [project.url]);

  // Keyboard navigation for fullscreen lightbox
  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex(
          (prev) => (prev + 1) % project.screenshots.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) =>
            (prev - 1 + project.screenshots.length) %
            project.screenshots.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, project.screenshots.length]);

  const activeShot =
    lightboxIndex !== null ? project.screenshots[lightboxIndex] : null;

  return (
    <div ref={rootRef} className="ap-home-root ap-detail-root">
      <PageHelmet pageTitle={project.pageTitle} />

      <div className="ap-reading-progress" aria-hidden="true">
        <div ref={progressBarRef} className="ap-reading-progress-bar" />
      </div>

      <HomeHeader />

      <main>
        {/* 1. Cinematic Full-Bleed Case Study Hero */}
        <section className="ap-detail-hero">
          <div
            className="ap-detail-hero-bg"
            style={{
              backgroundImage: `url("${encodeURI(project.heroImage)}")`,
            }}
          />
          <div className="ap-detail-hero-scrim" />
          <div className="ap-detail-hero-grid" aria-hidden="true" />

          <div className="container ap-detail-hero-container">
            <div className="ap-detail-hero-top" data-detail-crumb>
              <Link to="/" className="ap-detail-back-pill">
                <FiArrowLeft />
                <span>Back to Projects</span>
              </Link>
              <span className="ap-detail-case-num">
                CASE STUDY &bull; {caseNumber} / {totalCases}
              </span>
            </div>

            <div className="ap-detail-hero-main">
              <span className="ap-detail-category-badge" data-detail-hero-fade>
                <span className="ap-status-dot" />
                <span>{project.projectType}</span>
              </span>

              <h1 className="ap-detail-title">
                <span className="ap-line-mask">
                  <span className="ap-line-inner" data-detail-line>
                    {project.title}
                  </span>
                </span>
              </h1>

              <p className="ap-detail-subtitle" data-detail-hero-fade>
                {project.subtitle}
              </p>

              {project.links && project.links.length > 0 && (
                <div className="ap-detail-hero-actions" data-detail-hero-fade>
                  {project.links.map((cta) => (
                    <a
                      key={cta.url}
                      href={cta.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ap-btn-primary"
                    >
                      {cta.kind === "app" ? <FiSmartphone /> : <FiExternalLink />}
                      <span>{cta.label}</span>
                      <FiArrowUpRight />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Metadata Strip */}
            <div className="ap-detail-meta-strip">
              <div className="ap-detail-meta-cell" data-detail-stat>
                <span className="ap-detail-meta-label">Client</span>
                {project.clientUrl ? (
                  <a
                    href={project.clientUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ap-detail-meta-link"
                  >
                    {project.client} <FiArrowUpRight />
                  </a>
                ) : (
                  <strong className="ap-detail-meta-value">
                    {project.client}
                  </strong>
                )}
              </div>

              <div className="ap-detail-meta-cell" data-detail-stat>
                <span className="ap-detail-meta-label">Platform</span>
                <strong className="ap-detail-meta-value">
                  {project.projectType}
                </strong>
              </div>

              <div className="ap-detail-meta-cell" data-detail-stat>
                <span className="ap-detail-meta-label">Core Stack</span>
                <strong className="ap-detail-meta-value">
                  {project.techStack.map((t) => t.name).slice(0, 3).join(" · ")}
                </strong>
              </div>

              <div className="ap-detail-meta-cell" data-detail-stat>
                <span className="ap-detail-meta-label">Delivered By</span>
                <strong className="ap-detail-meta-value">
                  Aperra Solutions
                </strong>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Editorial Story + Sticky Glass Dossier */}
        <section className="ap-section ap-detail-overview-section">
          <div className="container">
            <div className="row">
              <div className="col-lg-8 pr-lg-5">
                <div className="ap-detail-story" data-detail-reveal>
                  <span className="ap-eyebrow">THE BRIEF &amp; SOLUTION</span>
                  <h2 className="ap-section-title">
                    Architecture Crafted for Scale &amp; Usability
                  </h2>
                  <p className="ap-detail-description">{project.description}</p>
                </div>

                {project.highlights && project.highlights.length > 0 && (
                  <div className="ap-detail-highlights">
                    <h3 className="ap-detail-subheading" data-detail-reveal>
                      Key Deliverables &amp; Capabilities
                    </h3>
                    <div className="ap-detail-highlights-grid">
                      {project.highlights.map((item) => (
                        <div key={item} className="ap-detail-highlight-item">
                          <span className="ap-detail-check">
                            <FiCheckCircle />
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="col-lg-4 mt-5 mt-lg-0">
                <aside className="ap-detail-dossier" data-detail-reveal>
                  <span className="ap-eyebrow">PROJECT DOSSIER</span>
                  <h3 className="ap-dossier-title">{project.title}</h3>

                  <div className="ap-dossier-rows">
                    <div className="ap-dossier-row">
                      <span>Client</span>
                      <strong>{project.client}</strong>
                    </div>
                    <div className="ap-dossier-row">
                      <span>Category</span>
                      <strong>{project.projectType}</strong>
                    </div>
                    <div className="ap-dossier-row">
                      <span>Screens</span>
                      <strong>{project.screenshots.length} Previews</strong>
                    </div>
                  </div>

                  <div className="ap-dossier-stack-pills">
                    {project.techStack.map((tech) => (
                      <span key={tech.name} className="ap-dossier-pill">
                        {tech.name}
                      </span>
                    ))}
                  </div>

                  <div className="ap-dossier-actions">
                    {project.links &&
                      project.links.map((cta) => (
                        <a
                          key={cta.url}
                          href={cta.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ap-dossier-btn"
                        >
                          <span>{cta.label}</span>
                          <FiArrowUpRight />
                        </a>
                      ))}
                    <Link to="/contact" className="ap-dossier-btn ap-dossier-btn--ghost">
                      <span>Build Something Similar</span>
                      <FiArrowRight />
                    </Link>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Project Tech Stack */}
        <section className="ap-section ap-detail-tech-section">
          <div className="container">
            <div className="ap-section-head text-center" data-detail-reveal>
              <span className="ap-eyebrow">TECHNOLOGY STACK</span>
              <h2 className="ap-section-title">
                Engineered With Modern Frameworks
              </h2>
            </div>

            <div className="ap-detail-tech-grid">
              {project.techStack.map((tech) => (
                <div key={tech.name} className="ap-detail-tech-card">
                  <div className="ap-detail-tech-logo">
                    <img src={tech.logo} alt={tech.name} loading="lazy" />
                  </div>
                  <span className="ap-detail-tech-name">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Interactive Visual Showcase Gallery */}
        <section className="ap-section ap-detail-gallery-section">
          <div className="container">
            <div className="ap-section-head ap-section-head--split" data-detail-reveal>
              <div>
                <span className="ap-eyebrow">INTERFACE SHOWCASE</span>
                <h2 className="ap-section-title">
                  {project.layout === "mobile"
                    ? "Mobile Screens & Flows"
                    : "Product Interface & Screens"}
                </h2>
              </div>
              <p className="ap-section-lead">
                Click any screen below to inspect it in full-screen gallery
                mode.
              </p>
            </div>

            <div
              className={
                project.layout === "mobile"
                  ? "ap-detail-gallery-mobile"
                  : "ap-detail-gallery-web"
              }
            >
              {project.screenshots.map((shot, idx) => (
                <button
                  key={`${shot.imgSrc}-${idx}`}
                  type="button"
                  className={`ap-detail-shot ${
                    project.layout === "mobile"
                      ? "ap-detail-shot--mobile"
                      : "ap-detail-shot--web"
                  }`}
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Expand ${shot.label}`}
                >
                  {project.layout === "web" && (
                    <div className="ap-browser-bar" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                      <p>{shot.label}</p>
                    </div>
                  )}

                  <div className="ap-shot-frame">
                    <img
                      src={shot.imgSrc}
                      alt={shot.label}
                      loading="lazy"
                    />
                    <div className="ap-shot-hover-badge">
                      <FiMaximize2 />
                      <span>Inspect Screen</span>
                    </div>
                  </div>

                  {project.layout === "mobile" && (
                    <div className="ap-mobile-shot-caption">
                      <span>{String(idx + 1).padStart(2, "0")}</span>
                      <strong>{shot.label}</strong>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Up Next Case Study Banner */}
        {nextProject && (
          <section className="ap-detail-next-section">
            <div className="container">
              <Link to={nextProject.url} className="ap-detail-next-card">
                <div
                  className="ap-detail-next-bg"
                  style={{
                    backgroundImage: `url("${encodeURI(nextProject.image)}")`,
                  }}
                />
                <div className="ap-detail-next-scrim" />
                <div className="ap-detail-next-content">
                  <div>
                    <span className="ap-eyebrow ap-eyebrow--light">
                      UP NEXT CASE STUDY
                    </span>
                    <h3>{nextProject.title.trim()}</h3>
                    <p>{nextProject.categoryLabel}</p>
                  </div>
                  <span className="ap-detail-next-arrow" aria-hidden="true">
                    <FiArrowRight />
                  </span>
                </div>
              </Link>
            </div>
          </section>
        )}
      </main>

      <HomeFooter />

      <div className="backto-top">
        <ScrollToTop showUnder={160}>
          <FiChevronUp />
        </ScrollToTop>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activeShot && (
        <div
          className="ap-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.label}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="ap-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ap-lightbox-top">
              <div className="ap-lightbox-caption">
                <span>
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(project.screenshots.length).padStart(2, "0")}
                </span>
                <strong>{activeShot.label}</strong>
              </div>
              <button
                type="button"
                className="ap-lightbox-close"
                aria-label="Close gallery"
                onClick={() => setLightboxIndex(null)}
              >
                <FiX />
              </button>
            </div>

            <div className="ap-lightbox-stage">
              <button
                type="button"
                className="ap-lightbox-nav ap-lightbox-nav--prev"
                aria-label="Previous image"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + project.screenshots.length) %
                      project.screenshots.length
                  )
                }
              >
                <FiChevronLeft />
              </button>

              <img src={activeShot.imgSrc} alt={activeShot.label} />

              <button
                type="button"
                className="ap-lightbox-nav ap-lightbox-nav--next"
                aria-label="Next image"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex + 1) % project.screenshots.length
                  )
                }
              >
                <FiChevronRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetailLayout;
