import { useState } from "react";
import { featuredProject, projects, sectionCopy, ui } from "../data";
import { useReveal } from "../hooks/useReveal";
import { ArrowUpRight } from "./Icons";
import PipelineDiagram from "./PipelineDiagram";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

const filters = ["All", ...new Set(projects.map((project) => project.category))];

export default function Projects() {
  const [sectionRef, visible] = useReveal();
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <section
      className={`section projects-section ${visible ? "is-visible" : ""}`}
      id="projects"
      aria-labelledby="projects-title"
      ref={sectionRef}
    >
      <div className="container">
        <SectionHeading
          eyebrow={sectionCopy.projects.eyebrow}
          title={sectionCopy.projects.title}
          id="projects-title"
          description={sectionCopy.projects.description}
        />

        <article className="featured-card glass reveal-block" aria-labelledby="featured-title">
          <div className="featured-glow" aria-hidden="true" />
          <div className="featured-copy">
            <div className="featured-meta">
              <div className="featured-meta-left">
                <span className="featured-label">{featuredProject.eyebrow}</span>
                {featuredProject.status ? (
                  <span className="featured-status">
                    <span className="featured-status-dot" aria-hidden="true" />
                    {featuredProject.status}
                  </span>
                ) : null}
              </div>
              <span className="featured-index" aria-hidden="true">
                01
              </span>
            </div>
            <h3 id="featured-title">{featuredProject.title}</h3>
            <p>{featuredProject.description}</p>

            <ul className="tag-list" aria-label="RAG chatbot technologies">
              {featuredProject.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            {featuredProject.liveDemo || featuredProject.source ? (
              <div className="featured-actions">
                {featuredProject.liveDemo ? (
                  <a
                    className="button button-small button-primary"
                    href={featuredProject.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live demo <ArrowUpRight size={15} />
                  </a>
                ) : null}
                {featuredProject.source ? (
                  <a
                    className="button button-small button-ghost"
                    href={featuredProject.source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Source <ArrowUpRight size={15} />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="featured-visual">
            <span className="featured-visual-label">{ui.featuredVisualLabel}</span>
            <PipelineDiagram steps={featuredProject.pipeline} caption={featuredProject.caption} />
          </div>
        </article>

        <div className="projects-toolbar">
          <div className="filter-row" role="group" aria-label="Filter projects by category">
            {filters.map((item) => (
              <button
                className={`filter-button ${filter === item ? "is-active" : ""}`}
                type="button"
                key={item}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="projects-count" aria-live="polite">
            {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? ui.projectUnit : ui.projectPlural}
          </p>
        </div>

        <div className="project-grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
