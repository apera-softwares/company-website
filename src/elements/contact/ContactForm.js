import React, { useEffect, useRef, useState } from "react";
import emailjs from "emailjs-com";
import { FiAlertCircle, FiCheckCircle, FiSend } from "react-icons/fi";

function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.target;
    setStatus("sending");

    emailjs
      .sendForm(
        "service_sah894i",
        "template_ed6vnsj",
        form,
        "IIm4vqqi9_--zMUBa"
      )
      .then(
        () => {
          form.reset();
          setStatus("success");
          if (timerRef.current) clearTimeout(timerRef.current);
          timerRef.current = setTimeout(() => setStatus("idle"), 6000);
        },
        () => {
          setStatus("error");
          if (timerRef.current) clearTimeout(timerRef.current);
          timerRef.current = setTimeout(() => setStatus("idle"), 6000);
        }
      );
  };

  return (
    <form className="ap-contact-form" onSubmit={sendEmail}>
      <div className="row">
        <div className="col-md-6">
          <div className="ap-field-group">
            <label htmlFor="contact-fullname">Your Name</label>
            <input
              id="contact-fullname"
              type="text"
              name="fullname"
              placeholder="e.g. Aarav Sharma"
              required
            />
          </div>
        </div>

        <div className="col-md-6">
          <div className="ap-field-group">
            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="you@company.com"
              required
            />
          </div>
        </div>

        <div className="col-md-6">
          <div className="ap-field-group">
            <label htmlFor="contact-phone">Phone Number</label>
            <input
              id="contact-phone"
              type="text"
              name="phone"
              placeholder="+91 98765 43210"
              required
            />
          </div>
        </div>

        <div className="col-md-6">
          <div className="ap-field-group">
            <label htmlFor="contact-subject">Project Subject</label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="Web App, Mobile App, SEO..."
              required
            />
          </div>
        </div>

        <div className="col-12">
          <div className="ap-field-group">
            <label htmlFor="contact-message">Project Details</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Tell us about your goals, timeline, and what you're looking to build..."
              required
            />
          </div>
        </div>
      </div>

      <div className="ap-contact-submit-row">
        <button
          className="ap-btn-primary ap-btn-primary--lg ap-contact-submit-btn"
          type="submit"
          value="submit"
          name="submit"
          id="mc-embedded-subscribe"
          disabled={status === "sending"}
        >
          <span>
            {status === "sending" ? "Sending Message..." : "Send Message"}
          </span>
          <FiSend />
        </button>
        <span className="ap-contact-sla">
          Typically replies within 24 hours
        </span>
      </div>

      {status === "success" && (
        <div className="ap-form-feedback ap-form-feedback--success" role="status">
          <FiCheckCircle />
          <span>
            Your message has been sent successfully. Our team will get back to
            you shortly!
          </span>
        </div>
      )}

      {status === "error" && (
        <div className="ap-form-feedback ap-form-feedback--error" role="alert">
          <FiAlertCircle />
          <span>
            Something went wrong while sending. Please email us directly at
            hello@aperasoftwares.com.
          </span>
        </div>
      )}
    </form>
  );
}

export default ContactForm;
