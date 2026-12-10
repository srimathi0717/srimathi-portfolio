import { about, projects, sectionCopy } from "../data";
import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      className={`section about-section ${visible ? "is-visible" : ""}`}
      id="about"
      aria-labelledby="about-title"
      ref={sectionRef}
    >
      <div className="container">
        <div className="about-grid">
          <div className="about-main">
            <SectionHeading
              eyebrow={sectionCopy.about.eyebrow}
              title={sectionCopy.about.title}
              id="about-title"
            />

            <div className="about-copy reveal-block">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <aside className="about-card glass reveal-block" aria-label="Current education">
              <div className="about-card-glow" aria-hidden="true" />
              <p className="about-card-kicker">
                <span className="about-card-dot" aria-hidden="true" />
                {about.sideCard.kicker}
              </p>
              <h3>{about.sideCard.degree}</h3>
              <p className="about-card-school">{about.sideCard.school}</p>
              <div className="about-card-meta">
                <span>{about.sideCard.period}</span>
                <span className="about-card-score">{about.sideCard.score}</span>
              </div>
            </aside>
          </div>

          <figure className="about-portrait reveal-block">
            <img
              src="/images/srimathi-profile.png"
              alt="Srimathi, wearing a light blue shirt and black trousers"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>

        <div className="stats stagger">
          {about.stats.map((stat) => (
            <div className="stat glass" key={stat.label}>
              <span className="stat-value">
                {stat.computed === "projectsLength" ? projects.length : stat.value}
              </span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
