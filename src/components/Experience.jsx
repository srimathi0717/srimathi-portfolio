import { experience, sectionCopy } from "../data";
import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";
import Timeline from "./Timeline";

export default function Experience() {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      className={`section timeline-section ${visible ? "is-visible" : ""}`}
      id="experience"
      aria-labelledby="experience-title"
      ref={sectionRef}
    >
      <div className="container">
        <SectionHeading
          eyebrow={sectionCopy.experience.eyebrow}
          title={sectionCopy.experience.title}
          id="experience-title"
        />

        <Timeline
          items={experience}
          label="Work experience"
          getKey={(job) => `${job.role}-${job.company}`}
          renderItem={(job) => (
            <article className="timeline-card glass">
              <h3>{job.role}</h3>
              <p className="timeline-org">{job.company}</p>
              <div className="timeline-meta">
                <span>{job.period}</span>
                <span className="timeline-duration">{job.duration}</span>
              </div>
              <ul className="timeline-list">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="tag-list" aria-label={`${job.role} technologies`}>
                {job.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          )}
        />
      </div>
    </section>
  );
}
