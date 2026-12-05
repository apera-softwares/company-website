import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const OpeningCurtain = ({ onRevealStart, onComplete }) => {
  const curtainRef = useRef(null);
  const progressRef = useRef(null);
  const counterRef = useRef(null);
  const logoWrapRef = useRef(null);
  const taglineRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      if (curtainRef.current) {
        curtainRef.current.style.display = "none";
      }
      if (onRevealStart) onRevealStart();
      if (onComplete) onComplete();
      return;
    }

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (curtainRef.current) {
            curtainRef.current.style.display = "none";
          }
          if (onComplete) {
            onComplete();
          }
        },
      });

      tl.fromTo(
        logoWrapRef.current,
        { y: 24, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.62, ease: "power3.out" }
      )
        .fromTo(
          taglineRef.current,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
          "-=0.3"
        )
        .to(
          progressRef.current,
          {
            scaleX: 1,
            duration: 1.15,
            ease: "power2.inOut",
          },
          "-=0.22"
        )
        .to(
          counter,
          {
            value: 100,
            duration: 1.15,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = `${String(
                  Math.round(counter.value)
                ).padStart(2, "0")}%`;
              }
            },
          },
          "<"
        )
        .to(
          [logoWrapRef.current, taglineRef.current],
          {
            y: -16,
            opacity: 0,
            duration: 0.36,
            ease: "power2.in",
          },
          "+=0.12"
        )
        .to(
          curtainRef.current,
          {
            yPercent: -100,
            duration: 0.85,
            ease: "power4.inOut",
            onStart: () => {
              // Begin hero text reveal smoothly as curtain lifts
              if (onRevealStart) {
                setTimeout(onRevealStart, 320);
              }
            },
          },
          "-=0.16"
        );
    }, curtainRef);

    return () => ctx.revert();
  }, [onRevealStart, onComplete]);

  return (
    <div ref={curtainRef} className="ap-opening-curtain" aria-hidden="true">
      <div className="ap-curtain-glow ap-curtain-glow--one" />
      <div className="ap-curtain-glow ap-curtain-glow--two" />
      <div className="ap-curtain-grid" />

      <div className="ap-curtain-center">
        <div ref={logoWrapRef} className="ap-curtain-logo">
          <img
            src="/assets/images/logo/logo-light.png"
            alt="Aperra Solutions"
          />
        </div>
        <p ref={taglineRef} className="ap-curtain-tagline">
          DIGITAL ENGINEERING &amp; PRODUCT STUDIO
        </p>
        <div className="ap-curtain-progress-wrap">
          <div className="ap-curtain-progress-track">
            <div ref={progressRef} className="ap-curtain-progress-bar" />
          </div>
          <span ref={counterRef} className="ap-curtain-counter">
            00%
          </span>
        </div>
      </div>
    </div>
  );
};

export default OpeningCurtain;
