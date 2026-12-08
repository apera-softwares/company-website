import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollToTop from "react-scroll-up";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiBarChart2,
  FiCheck,
  FiChevronUp,
  FiMonitor,
  FiSmartphone,
} from "react-icons/fi";
import Helmet from "../component/common/Helmet";
import OpeningCurtain from "../component/home/OpeningCurtain";
import HomeHeader from "../component/home/HomeHeader";
import HeroShowcase from "../component/home/HeroShowcase";
import HomePortfolioSection from "../component/home/HomePortfolioSection";
import HomeFooter from "../component/home/HomeFooter";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    index: "01",
    icon: <FiMonitor />,
    title: "Web Development",
    description:
      "Custom web applications, marketing platforms, and SaaS dashboards engineered for speed, accessibility, and seamless responsiveness.",
    tags: ["React & Next.js", "Node.js APIs", "E-Commerce"],
    bgImage: "/assets/images/bg/bg-image-21.jpg",
    url: "/web-devlopment",
  },
  {
    index: "02",
    icon: <FiSmartphone />,
    title: "Mobile App Development",
    description:
      "Intuitive iOS and Android apps built with native-grade performance, smooth micro-interactions, and scalable cloud backends.",
    tags: ["iOS & Android", "React Native", "App Store Launch"],
    bgImage: "/assets/images/bg/bg-image-23.jpg",
    url: "/mobile-app-devlopment",
  },
  {
    index: "03",
    icon: <FiBarChart2 />,
    title: "Digital Marketing",
    description:
      "Full-funnel growth strategies combining technical SEO, social storytelling, and high-ROAS paid campaigns to scale your brand.",
    tags: ["Technical SEO", "PPC Strategy", "Social Growth"],
    bgImage: "/assets/images/bg/bg-image-22.jpg",
    url: "/digital-marketing",
  },
];

const STATS = [
  { value: 10, suffix: "+", label: "Shipped Digital Products" },
  { value: 3, suffix: "", label: "Core Specialized Practices" },
  { value: 100, suffix: "%", label: "Custom-Crafted Architecture" },
  { value: 24, suffix: "/7", label: "Dedicated Engineering Support" },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description:
      "We map business goals, user journeys, and technical constraints to define a crisp product roadmap.",
  },
  {
    step: "02",
    title: "UI/UX Architecture",
    description:
      "Interactive wireframes and refined visual systems crafted for clarity, conversion, and brand distinction.",
  },
  {
    step: "03",
    title: "Full-Stack Engineering",
    description:
      "Clean, modular frontend and backend sprints with automated testing, security hardening, and performance tuning.",
  },
  {
    step: "04",
    title: "Launch & Scale",
    description:
      "Smooth cloud deployment, SEO readiness, analytics instrumentation, and continuous iteration post-launch.",
  },
];

const ABOUT_TABS = [
  {
    id: "vision",
    label: "Our Vision",
    content:
      "To empower businesses and ambitious founders to thrive in the digital age. Over the years, we have honed our craft and evolved alongside modern web and mobile technologies—standing today as a trusted engineering and design partner.",
    points: [
      "Web Development & Custom SaaS",
      "Mobile App Development (iOS & Android)",
      "Performance-Driven Digital Marketing",
    ],
  },
  {
    id: "mission",
    label: "Our Mission",
    content:
      "Every line of code and every interface detail is built around measurable client outcomes: faster load times, intuitive customer flows, and resilient software that grows effortlessly with your business.",
    points: [
      "Design-First Product Thinking",
      "Scalable Cloud & API Foundations",
      "Transparent Agile Collaboration",
    ],
  },
  {
    id: "promise",
    label: "Why Aperra",
    content:
      "We combine senior product engineering with agency-level visual polish—eliminating handoff friction between strategy, UI/UX design, full-stack development, and growth marketing.",
    points: [
      "End-to-End Delivery Under One Roof",
      "Modern JavaScript & Cloud Stack",
      "Long-Term Maintenance & Optimization",
    ],
  },
];

const TECH_STACK = [
  { name: "React", src: "/assets/images/brand/react.png" },
  { name: "Next.js", src: "/assets/images/brand/nextjs.svg" },
  { name: "Node.js", src: "/assets/images/brand/nodejs.png" },
  { name: "TypeScript", src: "/assets/images/brand/typescript.svg" },
  { name: "React Native", src: "/assets/images/brand/react-native.svg" },
  { name: "NestJS", src: "/assets/images/brand/nestjs.svg" },
  { name: "GraphQL", src: "/assets/images/brand/graphql.svg" },
  { name: "Express", src: "/assets/images/brand/express.png" },
  { name: "PostgreSQL", src: "/assets/images/brand/postgresql-type.svg" },
  { name: "AWS Cloud", src: "/assets/images/brand/aws-2.svg" },
];

const MARQUEE_ITEMS = [
  "WEB PLATFORMS",
  "MOBILE APPS",
  "UI/UX SYSTEMS",
  "CLOUD ARCHITECTURE",
  "DIGITAL GROWTH",
  "REACT & NEXT.JS",
  "NODE.JS & NESTJS",
  "PRODUCT DESIGN",
];

const AperraWebsite = () => {
  const rootRef = useRef(null);
  const marqueeTrackRef = useRef(null);
  const aboutPanelRef = useRef(null);
  const hasSwitchedAboutRef = useRef(false);
  const [openingDone, setOpeningDone] = useState(false);
  const [aboutTab, setAboutTab] = useState("vision");

  const handleRevealStart = useCallback(() => {
    setOpeningDone(true);
  }, []);

  const handleOpeningComplete = useCallback(() => {
    setOpeningDone(true);
    ScrollTrigger.refresh();
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Smooth continuous marquee
      if (marqueeTrackRef.current) {
        gsap.to(marqueeTrackRef.current, {
          xPercent: -50,
          duration: 24,
          ease: "none",
          repeat: -1,
        });
      }

      // Section headers & blocks reveal right as they enter the viewport
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.88,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 94%",
              once: true,
            },
          }
        );
      });

      // Stats counter animation
      gsap.utils.toArray("[data-stat-value]").forEach((el) => {
        const targetVal = Number(el.getAttribute("data-stat-value")) || 0;
        const suffix = el.getAttribute("data-stat-suffix") || "";
        const counterObj = { val: 0 };

        gsap.to(counterObj, {
          val: targetVal,
          duration: 1.45,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 94%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counterObj.val)}${suffix}`;
          },
        });
      });

      // Batch helper for crisp per-row on-view reveals
      const batchReveal = (selector, opts = {}) => {
        const items = gsap.utils.toArray(selector);
        if (!items.length) return;
        gsap.set(items, {
          y: opts.y ?? 32,
          opacity: 0,
          scale: opts.scale ?? 1,
        });
        ScrollTrigger.batch(items, {
          start: opts.start || "top 94%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: opts.duration ?? 0.82,
              stagger: opts.stagger ?? 0.11,
              ease: "power3.out",
              overwrite: true,
            });
          },
        });
      };

      batchReveal(".ap-service-card", { y: 34, duration: 0.85, stagger: 0.13 });
      batchReveal(".ap-process-card", { y: 32, duration: 0.82, stagger: 0.12 });
      batchReveal(".ap-tech-card", {
        y: 24,
        scale: 0.97,
        duration: 0.72,
        stagger: 0.06,
      });
      batchReveal(".ap-footer-col", { y: 26, duration: 0.8, stagger: 0.12 });

      // Process line draw
      gsap.fromTo(
        ".ap-process-line-fill",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".ap-process-grid",
            start: "top 92%",
            once: true,
          },
        }
      );

      // About visual reveal
      gsap.fromTo(
        ".ap-about-media-frame",
        { scale: 0.96, opacity: 0, y: 28 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.92,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ap-about-media-frame",
            start: "top 93%",
            once: true,
          },
        }
      );

      // CTA scroll-driven width expansion (5-col centered -> full width) + word opacity reveal
      const isCompact = window.innerWidth < 768;
      gsap.set(".ap-cta-box", {
        width: isCompact ? "82%" : "41.6667%",
        marginLeft: "auto",
        marginRight: "auto",
      });
      gsap.set(".ap-cta-bg", { scale: 1.2 });
      gsap.set("[data-cta-word]", { opacity: 0, y: 24 });

      const ctaTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".ap-cta-section",
          start: "top 92%",
          end: "bottom 90%",
          scrub: 0.75,
        },
      });

      ctaTl
        .to(
          ".ap-cta-box",
          {
            width: "100%",
            duration: 0.65,
            ease: "power2.out",
          },
          0
        )
        .to(
          ".ap-cta-bg",
          {
            scale: 1.04,
            duration: 0.75,
            ease: "power2.out",
          },
          0
        )
        .to(
          "[data-cta-word]",
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.1,
            ease: "power2.out",
          },
          0.28
        );
    }, rootRef);

    const handleRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleRefresh);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(handleRefresh);
    }

    return () => {
      window.removeEventListener("load", handleRefresh);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!hasSwitchedAboutRef.current || !aboutPanelRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        aboutPanelRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.48, ease: "power2.out" }
      );
    }, aboutPanelRef);
    return () => ctx.revert();
  }, [aboutTab]);

  const currentAboutTab =
    ABOUT_TABS.find((tab) => tab.id === aboutTab) || ABOUT_TABS[0];

  return (
    <div ref={rootRef} className="ap-home-root">
      <Helmet pageTitle="" />

      <OpeningCurtain
        onRevealStart={handleRevealStart}
        onComplete={handleOpeningComplete}
      />

      <HomeHeader />

      <main>
        <HeroShowcase ready={openingDone} />

        {/* Infinite Capability Marquee */}
        <div className="ap-marquee-band" aria-hidden="true">
          <div ref={marqueeTrackRef} className="ap-marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="ap-marquee-item">
                <span className="ap-marquee-dot" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Metrics Authority Bar */}
        <section className="ap-stats-band">
          <div className="container">
            <div className="ap-stats-grid" data-reveal>
              {STATS.map((stat) => (
                <div key={stat.label} className="ap-stat-item">
                  <div
                    className="ap-stat-value"
                    data-stat-value={stat.value}
                    data-stat-suffix={stat.suffix}
                  >
                    0{stat.suffix}
                  </div>
                  <div className="ap-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Bento Section */}
        <section className="ap-section ap-services-section" id="service">
          <div className="container">
            <div className="ap-section-head text-center" data-reveal>
              <span className="ap-eyebrow">WHAT WE DO</span>
              <h2 className="ap-section-title">
                Capabilities Built for Modern Businesses
              </h2>
              <p className="ap-section-lead mx-auto">
                At Aperra Solutions, we combine refined design, full-stack
                engineering, and growth marketing to turn ambitious ideas into
                category-defining products.
              </p>
            </div>

            <div className="row ap-services-grid">
              {SERVICES.map((service) => (
                <div key={service.title} className="col-lg-4 col-md-6 mb-4">
                  <Link to={service.url} className="ap-service-card">
                    <div
                      className="ap-service-bg"
                      style={{
                        backgroundImage: `url("${encodeURI(service.bgImage)}")`,
                      }}
                    />
                    <div className="ap-service-scrim" />
                    <div className="ap-service-card-inner">
                      <div className="ap-service-card-top">
                        <span className="ap-service-icon">{service.icon}</span>
                        <span className="ap-service-num">{service.index}</span>
                      </div>
                      <h3 className="ap-service-title">{service.title}</h3>
                      <p className="ap-service-desc">{service.description}</p>
                      <div className="ap-service-tags">
                        {service.tags.map((tag) => (
                          <span key={tag} className="ap-service-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="ap-service-footer">
                        <span>Explore Service</span>
                        <FiArrowRight />
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Showcase */}
        <HomePortfolioSection />

        {/* Dark Process Timeline Section */}
        <section className="ap-section ap-process-section" id="process">
          <div className="container">
            <div className="ap-section-head ap-section-head--dark" data-reveal>
              <span className="ap-eyebrow ap-eyebrow--light">HOW WE BUILD</span>
              <h2 className="ap-section-title text-white">
                From First Concept to Scaled Production
              </h2>
              <p className="ap-section-lead">
                A transparent, sprint-driven studio workflow designed to keep
                quality high and momentum unmistakable.
              </p>
            </div>

            <div className="ap-process-grid-wrap">
              <div className="ap-process-line d-none d-lg-block">
                <div className="ap-process-line-fill" />
              </div>
              <div className="row ap-process-grid">
                {PROCESS_STEPS.map((item) => (
                  <div key={item.step} className="col-lg-3 col-md-6 mb-4">
                    <div className="ap-process-card">
                      <div className="ap-process-step">{item.step}</div>
                      <h3 className="ap-process-title">{item.title}</h3>
                      <p className="ap-process-desc">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Editorial About Section */}
        <section className="ap-section ap-about-section" id="about">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-5 mb-5 mb-lg-0">
                <div className="ap-about-media-frame">
                  <div
                    className="ap-about-bg-canvas"
                    role="img"
                    aria-label="Aperra Solutions Team & Studio"
                    style={{
                      backgroundImage: 'url("/assets/images/about/about.png")',
                    }}
                  />
                  <div className="ap-about-float-card">
                    <span className="ap-about-float-kicker">
                      DIGITAL PARTNER
                    </span>
                    <strong>Design, Code &amp; Growth in Sync</strong>
                  </div>
                </div>
              </div>

              <div className="col-lg-7 pl-lg-5">
                <div className="ap-about-content" data-reveal>
                  <span className="ap-eyebrow">ABOUT APERRA SOLUTIONS</span>
                  <h2 className="ap-section-title">
                    Passionate Builders Shaping Digital Experiences
                  </h2>
                  <p className="ap-about-intro">
                    We are more than a software vendor—we are a dedicated team
                    of designers, engineers, and strategists committed to
                    helping businesses thrive in a fast-moving digital economy.
                  </p>

                  <div className="ap-about-tabs" role="tablist" aria-label="About Aperra">
                    {ABOUT_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={aboutTab === tab.id}
                        className={`ap-about-tab-btn ${
                          aboutTab === tab.id ? "is-active" : ""
                        }`}
                        onClick={() => {
                          hasSwitchedAboutRef.current = true;
                          setAboutTab(tab.id);
                        }}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div ref={aboutPanelRef} className="ap-about-tab-panel">
                    <p>{currentAboutTab.content}</p>
                    <ul className="ap-about-checklist">
                      {currentAboutTab.points.map((point) => (
                        <li key={point}>
                          <span className="ap-check-badge">
                            <FiCheck />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Stack Section */}
        <section className="ap-section ap-tech-section">
          <div className="container">
            <div className="ap-section-head text-center" data-reveal>
              <span className="ap-eyebrow">OUR TECHNOLOGY STACK</span>
              <h2 className="ap-section-title">
                Modern Tools Powering Every Release
              </h2>
              <p className="ap-section-lead mx-auto">
                Cutting-edge JavaScript, TypeScript, and cloud technologies
                chosen for reliability, velocity, and long-term scale.
              </p>
            </div>

            <div className="ap-tech-grid">
              {TECH_STACK.map((tech) => (
                <div key={tech.name} className="ap-tech-card">
                  <div className="ap-tech-logo-wrap">
                    <img src={tech.src} alt={tech.name} loading="lazy" />
                  </div>
                  <span className="ap-tech-name">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Premium Call To Action */}
        <section className="ap-cta-section">
          <div className="container-fluid ap-cta-outer">
            <div className="ap-cta-box">
              <div
                className="ap-cta-bg"
                style={{
                  backgroundImage: 'url("/assets/images/bg/bg-image-23.jpg")',
                }}
                aria-hidden="true"
              />
              <div className="ap-cta-glow" aria-hidden="true" />
              <div className="ap-cta-content">
                <span
                  className="ap-eyebrow ap-eyebrow--light"
                  data-cta-word
                >
                  READY TO LAUNCH
                </span>
                <h2 data-cta-word>
                  Let&apos;s Build Something Extraordinary Together
                </h2>
                <p data-cta-word>
                  Have a web platform, mobile app, or digital growth initiative
                  in mind? Tell us what you&apos;re building.
                </p>
                <div className="ap-cta-actions" data-cta-word>
                  <Link
                    to="/contact"
                    className="ap-btn-primary ap-btn-primary--lg"
                  >
                    <span>Start a Conversation</span>
                    <FiArrowUpRight />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <HomeFooter />

      <div className="backto-top">
        <ScrollToTop showUnder={160}>
          <FiChevronUp />
        </ScrollToTop>
      </div>
    </div>
  );
};

export default AperraWebsite;
