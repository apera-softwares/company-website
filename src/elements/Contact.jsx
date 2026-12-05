import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollToTop from "react-scroll-up";
import { FaLinkedinIn } from "react-icons/fa";
import {
  FiArrowLeft,
  FiArrowUpRight,
  FiChevronUp,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import PageHelmet from "../component/common/Helmet";
import HomeHeader from "../component/home/HomeHeader";
import HomeFooter from "../component/home/HomeFooter";
import ContactForm from "../elements/contact/ContactForm";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_CHANNELS = [
  {
    num: "01",
    icon: <FiPhone />,
    title: "Direct Phone",
    caption: "Mon – Sat, 10:00 AM – 7:00 PM IST",
    value: "+91 87882 41970",
    href: "tel:+918788241970",
  },
  {
    num: "02",
    icon: <FiMail />,
    title: "Email Address",
    caption: "For proposals, projects & support",
    value: "hello@aperasoftwares.com",
    href: "mailto:hello@aperasoftwares.com",
  },
  {
    num: "03",
    icon: <FiMapPin />,
    title: "Studio Address",
    caption: "Nagpur, Maharashtra, India",
    value: "21 Diwan Layout, Manewada, Tata Chowk, Nagpur 440027",
    href: null,
  },
];

const NEXT_STEPS = [
  {
    step: "01",
    title: "Discovery & Alignment",
    desc: "We review your goals, product vision, and timeline within 24 hours.",
  },
  {
    step: "02",
    title: "Technical & UI Roadmap",
    desc: "Receive a clear scope, architecture plan, and milestone breakdown.",
  },
  {
    step: "03",
    title: "Dedicated Studio Kickoff",
    desc: "Our engineers and designers begin shipping with weekly sprint updates.",
  },
];

const Contact = () => {
  const rootRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      heroTl
        .fromTo(
          "[data-contact-crumb]",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 }
        )
        .fromTo(
          "[data-contact-line]",
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.12 },
          "-=0.35"
        )
        .fromTo(
          "[data-contact-fade]",
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 },
          "-=0.5"
        );

      gsap.fromTo(
        ".ap-contact-hero-bg",
        { scale: 1.06 },
        { scale: 1, duration: 1.7, ease: "power2.out" }
      );

      const batchReveal = (selector, opts = {}) => {
        const items = gsap.utils.toArray(selector);
        if (!items.length) return;
        gsap.set(items, {
          y: opts.y ?? 28,
          opacity: 0,
          scale: opts.scale ?? 0.98,
        });
        ScrollTrigger.batch(items, {
          start: "top 93%",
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

      batchReveal(".ap-contact-channel-card", { y: 30, stagger: 0.11 });
      batchReveal(".ap-footer-col", { y: 24, duration: 0.75, stagger: 0.1 });

      gsap.fromTo(
        ".ap-contact-form-card",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ap-contact-main-section",
            start: "top 90%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".ap-contact-side-card",
        { y: 32, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.88,
          delay: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".ap-contact-main-section",
            start: "top 90%",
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
  }, []);

  return (
    <div ref={rootRef} className="ap-home-root ap-contact-root">
      <PageHelmet pageTitle="Contact" />

      <HomeHeader />

      <main>
        {/* 1. Cinematic Contact Hero */}
        <section className="ap-contact-hero">
          <div
            className="ap-contact-hero-bg"
            style={{
              backgroundImage: 'url("/assets/images/bg/bg-image-17.jpg")',
            }}
          />
          <div className="ap-contact-hero-scrim" />
          <div className="ap-detail-hero-grid" aria-hidden="true" />

          <div className="container ap-contact-hero-container">
            <div className="ap-detail-hero-top" data-contact-crumb>
              <Link to="/" className="ap-detail-back-pill">
                <FiArrowLeft />
                <span>Back to Home</span>
              </Link>
              <span className="ap-detail-case-num">
                APERRA SOLUTIONS &bull; NEW INQUIRIES
              </span>
            </div>

            <div className="ap-contact-hero-center">
              <div className="ap-hero-badge" data-contact-fade>
                <span className="ap-status-dot" />
                <span>ACCEPTING NEW WEB, MOBILE &amp; GROWTH PROJECTS</span>
              </div>

              <h1 className="ap-contact-title">
                <span className="ap-line-mask">
                  <span className="ap-line-inner" data-contact-line>
                    Connect{" "}
                    <span className="ap-text-gradient">With Us</span>
                  </span>
                </span>
              </h1>

              <p className="ap-contact-subtitle" data-contact-fade>
                We&apos;d love to hear from you. Reach out to start a
                conversation about how we can help design, engineer, and grow
                your digital product.
              </p>

              <div className="ap-contact-quick-pills" data-contact-fade>
                <a href="tel:+918788241970" className="ap-btn-primary">
                  <FiPhone />
                  <span>+91 87882 41970</span>
                </a>
                <a
                  href="mailto:hello@aperasoftwares.com"
                  className="ap-btn-ghost"
                >
                  <FiMail />
                  <span>hello@aperasoftwares.com</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Contact Channels Bento Strip */}
        <section className="ap-contact-channels-section">
          <div className="container">
            <div className="ap-contact-channels-grid">
              {CONTACT_CHANNELS.map((item) => {
                const Inner = (
                  <>
                    <div className="ap-contact-channel-top">
                      <span className="ap-service-icon">{item.icon}</span>
                      <span className="ap-service-num">{item.num}</span>
                    </div>
                    <h3 className="ap-contact-channel-title">{item.title}</h3>
                    <p className="ap-contact-channel-caption">{item.caption}</p>
                    <div className="ap-contact-channel-value">
                      <span>{item.value}</span>
                      {item.href && <FiArrowUpRight />}
                    </div>
                  </>
                );

                return item.href ? (
                  <a
                    key={item.num}
                    href={item.href}
                    className="ap-contact-channel-card"
                  >
                    {Inner}
                  </a>
                ) : (
                  <div key={item.num} className="ap-contact-channel-card">
                    {Inner}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Main Inquiry Form & Studio Visual Card */}
        <section className="ap-section ap-contact-main-section">
          <div className="container">
            <div className="row align-items-stretch">
              <div className="col-lg-7 mb-5 mb-lg-0">
                <div className="ap-contact-form-card">
                  <div className="ap-contact-form-head">
                    <span className="ap-eyebrow">START A CONVERSATION</span>
                    <h2 className="ap-section-title">
                      Tell Us About Your Project
                    </h2>
                    <p className="ap-section-lead">
                      Share your requirements below and our engineering team
                      will follow up with next steps.
                    </p>
                  </div>

                  <ContactForm />
                </div>
              </div>

              <div className="col-lg-5">
                <aside className="ap-contact-side-card">
                  <div
                    className="ap-contact-side-bg"
                    style={{
                      backgroundImage:
                        'url("/assets/images/about/about-6.jpg")',
                    }}
                  />
                  <div className="ap-contact-side-scrim" />

                  <div className="ap-contact-side-inner">
                    <div>
                      <span className="ap-eyebrow ap-eyebrow--light">
                        WHAT HAPPENS NEXT
                      </span>
                      <h3 className="ap-contact-side-title">
                        From First Message to Launch Roadmap
                      </h3>
                    </div>

                    <div className="ap-contact-steps">
                      {NEXT_STEPS.map((item) => (
                        <div key={item.step} className="ap-contact-step-row">
                          <span className="ap-contact-step-num">
                            {item.step}
                          </span>
                          <div>
                            <h4>{item.title}</h4>
                            <p>{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="ap-contact-side-foot">
                      <span>Follow Aperra Solutions</span>
                      <a
                        href="https://www.linkedin.com/company/aperra-solutions/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ap-contact-linkedin"
                      >
                        <FaLinkedinIn />
                        <span>LinkedIn</span>
                        <FiArrowUpRight />
                      </a>
                    </div>
                  </div>
                </aside>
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

export default Contact;
