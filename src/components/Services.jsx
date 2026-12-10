import { sectionCopy, services, servicesBanner } from "../data";
import { useReveal } from "../hooks/useReveal";
import { ArrowUpRight, ServiceIcon } from "./Icons";
import SectionHeading from "./SectionHeading";

export default function Services() {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      className={`section services-section ${visible ? "is-visible" : ""}`}
      id="services"
      aria-labelledby="services-title"
      ref={sectionRef}
    >
      <div className="container">
        <SectionHeading
          eyebrow={sectionCopy.services.eyebrow}
          title={sectionCopy.services.title}
          description={sectionCopy.services.description}
          id="services-title"
          accentLastWord
          underline
        />

        <div className="service-grid stagger">
          {services.map((service) => (
            <article className="service-card glass" key={service.number}>
              <span className="service-number" aria-hidden="true">
                {service.number}
              </span>
              <span className="service-icon" aria-hidden="true">
                <ServiceIcon name={service.icon} size={24} />
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a
                className="service-arrow"
                href="#contact"
                aria-label={`Get in touch about ${service.title}`}
              >
                <ArrowUpRight size={18} />
              </a>
            </article>
          ))}
        </div>

        <div className="services-banner glass reveal-block">
          <p>{servicesBanner.text}</p>
          <a className="button button-primary" href={servicesBanner.href}>
            {servicesBanner.cta}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
