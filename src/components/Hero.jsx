import { Download } from "lucide-react";
import { profile, socialLinks, ui } from "../data";
import { ArrowRight, ContactIcon, Mail } from "./Icons";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-aura" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="availability">
            <span className="availability-dot" aria-hidden="true" />
            {profile.availability}
          </p>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-intro">
              Hey, I’m <span className="hero-name">{profile.name}</span>
            </span>
            <span className="hero-role gradient-text">{profile.title}</span>
          </h1>

          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              {ui.primaryCta}
              <ArrowRight size={17} />
            </a>
            <a className="button button-ghost" href="#contact">
              {ui.secondaryCta}
              <Mail size={16} />
            </a>
            <a
              className="button button-ghost"
              href="/Srimathi-S-Resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Srimathi's resume as PDF"
            >
              Download Resume
              <Download size={16} />
            </a>
          </div>

          <div className="hero-socials">
            {socialLinks.map((link) => (
              <a
                key={link.id}
                className="hero-social"
                href={link.href}
                aria-label={link.label}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
              >
                <ContactIcon name={link.id} size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="hero-rail" aria-hidden="true">
          <span>AI</span>
          <span className="hero-rail-line" />
          <span>ML</span>
          <span className="hero-rail-line" />
          <span>DATA</span>
        </div>
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll to explore the About section">
        <span>{ui.scrollCue}</span>
        <span className="scroll-cue-line" aria-hidden="true" />
      </a>
    </section>
  );
}
