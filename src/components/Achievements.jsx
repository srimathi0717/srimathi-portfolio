import { useEffect, useState } from "react";
import { achievementStats, achievements, sectionCopy, skillCategories } from "../data";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useReveal } from "../hooks/useReveal";
import { AchievementIcon } from "./Icons";
import SectionHeading from "./SectionHeading";

const COUNT_DURATION = 1600;
const totalTechnologies = Math.floor(
  skillCategories.reduce((total, category) => total + category.skills.length, 0) / 10
) * 10;
const stats = achievementStats.map((stat) =>
  stat.computed === "technologies" ? { ...stat, value: totalTechnologies } : stat
);

export default function Achievements() {
  const [sectionRef, visible] = useReveal();
  const reduced = usePrefersReducedMotion();
  const [counts, setCounts] = useState(() => stats.map(() => 0));

  useEffect(() => {
    if (!visible) return undefined;

    if (reduced) {
      setCounts(stats.map((stat) => stat.value));
      return undefined;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / COUNT_DURATION);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(stats.map((stat) => Math.round(stat.value * eased)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, reduced]);

  return (
    <section
      className={`section achievements-section ${visible ? "is-visible" : ""}`}
      id="achievements"
      aria-labelledby="achievements-title"
      ref={sectionRef}
    >
      <div className="container">
        <SectionHeading
          eyebrow={sectionCopy.achievements.eyebrow}
          title={sectionCopy.achievements.title}
          id="achievements-title"
        />

        <div className="achievement-grid stagger">
          {achievements.map((item) => (
            <article className="achievement-card glass" key={item.title}>
              <span className="achievement-icon" aria-hidden="true">
                <AchievementIcon name={item.icon} size={24} />
              </span>
              <h3>{item.title}</h3>
              <span
                className={`achievement-status ${
                  item.status === "Ongoing" ? "is-ongoing" : "is-completed"
                }`}
              >
                {item.status}
              </span>
              <p className="achievement-source">{item.source}</p>
              <p className="achievement-desc">{item.description}</p>
              <div className="achievement-meta">
                <span className="achievement-date">{item.date}</span>
                <span className="achievement-tag">{item.category}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="achievement-stats">
          {stats.map((stat, index) => (
            <div className="achievement-stat glass" key={stat.label}>
              <span className="achievement-stat-value">
                {counts[index]}
                {stat.suffix}
              </span>
              <span className="achievement-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
