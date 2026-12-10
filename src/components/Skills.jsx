import { Brain, Code2, Server, Sparkles } from "lucide-react";
import { sectionCopy, skillCategories } from "../data";
import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";

const categoryIcons = {
  code: Code2,
  brain: Brain,
  sparkles: Sparkles,
  server: Server,
};

export default function Skills() {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      className={`section skills-section ${visible ? "is-visible" : ""}`}
      id="skills"
      aria-labelledby="skills-title"
      ref={sectionRef}
    >
      <div className="container">
        <SectionHeading
          eyebrow={sectionCopy.skills.eyebrow}
          title={sectionCopy.skills.title}
          id="skills-title"
          description={sectionCopy.skills.description}
        />

        <div className="skills-grid stagger">
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.icon] ?? Sparkles;

            return (
              <article className="skill-group glass" key={category.title}>
                <div className="skill-group-head">
                  <span className="skill-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3>{category.title}</h3>
                </div>
                <ul className="chip-list" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
