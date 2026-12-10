import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "./Icons";

export default function ProjectCard({ project, index }) {
  const {
    id,
    title,
    category,
    tagline,
    description,
    highlights = [],
    tags = [],
    githubUrl,
    liveDemo,
  } = project;

  return (
    <article
      className="project-card glass"
      style={{ "--card-index": index }}
      aria-labelledby={`project-title-${id}`}
    >
      <span
        className={`project-glyph project-glyph--${category === "AI/ML" ? "ai" : "stack"}`}
        aria-hidden="true"
      />

      <div className="project-card-head">
        <span className="project-category">{category}</span>
        <span className="project-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 id={`project-title-${id}`}>{title}</h3>
      {tagline ? <p className="project-tagline">{tagline}</p> : null}
      <p className="project-description">{description}</p>

      {highlights.length ? (
        <ul className="highlight-list" aria-label={`${title} highlights`}>
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      ) : null}

      {tags.length ? (
        <ul className="tag-list" aria-label={`${title} technologies`}>
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      ) : null}

      {githubUrl || liveDemo ? (
        <div className="project-actions">
          {githubUrl ? (
            <a
              className="button button-small button-ghost"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${title} on GitHub`}
            >
              <FaGithub size={15} aria-hidden="true" />
              GitHub
            </a>
          ) : null}
          {liveDemo ? (
            <a
              className="button button-small button-primary"
              href={liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo of ${title}`}
            >
              Live demo
              <ArrowUpRight size={15} />
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
