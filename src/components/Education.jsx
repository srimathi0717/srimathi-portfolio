import { education, sectionCopy } from "../data";
import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";
import Timeline from "./Timeline";

export default function Education() {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      className={`section timeline-section education-section ${visible ? "is-visible" : ""}`}
      id="education"
      aria-labelledby="education-title"
      ref={sectionRef}
    >
      <div className="container">
        <SectionHeading
          eyebrow={sectionCopy.education.eyebrow}
          title={sectionCopy.education.title}
          id="education-title"
        />

        <Timeline
          items={education}
          label="Academic background"
          getKey={(entry) => `${entry.badge}-${entry.period}`}
          renderItem={(entry) => (
            <article className="timeline-card glass">
              <h3>{entry.degree}</h3>
              <p className="timeline-org">{entry.school}</p>
              <div className="timeline-meta">
                <span className="edu-badge">{entry.badge}</span>
                {entry.status ? (
                  <span className="edu-current">{entry.status}</span>
                ) : null}
                <span className="timeline-period">{entry.period}</span>
              </div>
              <div className="edu-score">
                <span>{entry.scoreLabel}</span>
                <strong>{entry.score}</strong>
              </div>
            </article>
          )}
        />
      </div>
    </section>
  );
}
