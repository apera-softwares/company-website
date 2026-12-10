import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiLayers,
  FiSmartphone,
  FiTrendingUp,
} from "react-icons/fi";

const HERO_PILLARS = [
  {
    id: "web",
    num: "01",
    label: "Web Platforms",
    summary: "React, Next.js & scalable cloud systems built for conversion.",
    heroBg: "/assets/images/bg/bg-image-21.jpg",
    link: "/web-devlopment",
    icon: <FiLayers />,
  },
  {
    id: "mobile",
    num: "02",
    label: "Mobile Apps",
    summary: "Fluid iOS & Android applications with native-grade polish.",
    heroBg: "/assets/images/bg/bg-image-23.jpg",
    link: "/mobile-app-devlopment",
    icon: <FiSmartphone />,
  },
  {
    id: "growth",
    num: "03",
    label: "Digital Growth",
    summary: "Technical SEO, social & paid media engineered for ROI.",
    heroBg: "/assets/images/bg/bg-image-22.jpg",
    link: "/digital-marketing",
    icon: <FiTrendingUp />,
  },
];

const HERO_HIGHLIGHTS = [
  { value: "15+", label: "Products Shipped" },
  { value: "99.9%", label: "Cloud Uptime" },
  { value: "360°", label: "Design to Growth" },
];

const HeroShowcase = ({ ready }) => {
  const heroRef = useRef(null);
  const bgRefs = useRef([]);
  const orbOneRef = useRef(null);
  const orbTwoRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_PILLARS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!ready) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          "[data-hero-fade], [data-hero-line], [data-hero-badge], .ap-hero-dock-card",
          {
            clearProps: "all",
            opacity: 1,
            y: 0,
            yPercent: 0,
          }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-hero-badge]",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.78 }
      )
        .fromTo(
          "[data-hero-line]",
          { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.08, stagger: 0.13 },
          "-=0.45"
        )
        .fromTo(
          "[data-hero-fade]",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.86, stagger: 0.11 },
          "-=0.62"
        )
        .fromTo(
          ".ap-hero-dock-card",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.88, stagger: 0.12 },
          "-=0.55"
        );

      gsap.to(orbOneRef.current, {
        x: 34,
        y: -26,
        duration: 6.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(orbTwoRef.current, {
        x: -28,
        y: 30,
        duration: 7.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      bgRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (idx === activeIndex) {
          gsap.fromTo(
            el,
            { opacity: 0, scale: 1.06 },
            { opacity: 0.88, scale: 1, duration: 1.25, ease: "power2.out" }
          );
        } else {
          gsap.to(el, {
            opacity: 0,
            duration: 0.9,
            ease: "power2.out",
          });
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, [activeIndex]);

  const scrollToPortfolio = (e) => {
    e.preventDefault();
    const el = document.querySelector("#portfolio");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section ref={heroRef} className="ap-hero" id="top">
      <div className="ap-hero-bg">
        {HERO_PILLARS.map((pillar, idx) => (
          <div
            key={pillar.id}
            ref={(el) => {
              bgRefs.current[idx] = el;
            }}
            className={`ap-hero-bg-photo ${
              idx === activeIndex ? "is-active" : ""
            }`}
            style={{ backgroundImage: `url("${encodeURI(pillar.heroBg)}")` }}
          />
        ))}
        <div className="ap-hero-bg-vignette" />
        <div ref={orbOneRef} className="ap-hero-orb ap-hero-orb--crimson" />
        <div ref={orbTwoRef} className="ap-hero-orb ap-hero-orb--violet" />
        <div className="ap-hero-grid" />
      </div>

      <div className="container ap-hero-container">
        <div className="ap-hero-center">
          <div className="ap-hero-badge" data-hero-badge>
            <span className="ap-status-dot" />
            <span>APERRA SOLUTIONS &bull; WEB, MOBILE &amp; GROWTH STUDIO</span>
          </div>

          <h1 className="ap-hero-title">
            <span className="ap-line-mask">
              <span className="ap-line-inner" data-hero-line>
                We Craft{" "}
                <span className="ap-text-gradient">Digital Products</span>
              </span>
            </span>
            <span className="ap-line-mask">
              <span className="ap-line-inner" data-hero-line>
                Built to Lead &amp; Scale.
              </span>
            </span>
          </h1>

          <p className="ap-hero-subtitle" data-hero-fade>
            Aperra Solutions designs, engineers, and grows high-impact web
            platforms, mobile applications, and digital brands that stand out.
          </p>

          <div className="ap-hero-actions" data-hero-fade>
            <Link to="/contact" className="ap-btn-primary">
              <span>Start Your Project</span>
              <FiArrowUpRight />
            </Link>
            <a
              href="#portfolio"
              onClick={scrollToPortfolio}
              className="ap-btn-ghost"
            >
              <span>Explore Our Work</span>
              <FiArrowRight />
            </a>
          </div>

          <div className="ap-hero-highlights" data-hero-fade>
            {HERO_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="ap-hero-highlight-item">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="ap-hero-dock" role="tablist" aria-label="Core Capabilities">
          {HERO_PILLARS.map((pillar, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={pillar.id}
                role="tab"
                tabIndex={0}
                aria-selected={isActive}
                className={`ap-hero-dock-card ${isActive ? "is-active" : ""}`}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
              >
                <div className="ap-hero-dock-top">
                  <span className="ap-hero-dock-icon">{pillar.icon}</span>
                  <span className="ap-hero-dock-num">{pillar.num}</span>
                </div>
                <h3 className="ap-hero-dock-title">{pillar.label}</h3>
                <p className="ap-hero-dock-desc">{pillar.summary}</p>
                <div className="ap-hero-dock-foot">
                  <Link
                    to={pillar.link}
                    className="ap-hero-dock-link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>Explore</span>
                    <FiArrowUpRight />
                  </Link>
                  <span className="ap-hero-dock-bar" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HeroShowcase;
