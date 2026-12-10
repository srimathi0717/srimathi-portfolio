import { contact, sectionCopy } from "../data";
import { useReveal } from "../hooks/useReveal";
import { ArrowUpRight, ContactIcon } from "./Icons";

export default function Contact() {
  const [sectionRef, visible] = useReveal();

  return (
    <section
      className={`section contact-section ${visible ? "is-visible" : ""}`}
      id="contact"
      aria-labelledby="contact-title"
      ref={sectionRef}
    >
      <div className="container">
        <div className="contact-panel glass reveal-block">
          <div className="contact-glow" aria-hidden="true" />

          <div className="contact-main">
            <p className="eyebrow">
              <span aria-hidden="true">//</span> {sectionCopy.contact.eyebrow}
            </p>
            <h2 id="contact-title">{contact.heading}</h2>
            <p className="contact-sub">{contact.sub}</p>

            <div className="contact-grid">
              {contact.links.map((link) => (
                <a
                  className={`contact-link${["email", "phone"].includes(link.id) ? ` contact-link--${link.id}` : ""}`}
                  href={link.href}
                  key={link.id}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noreferrer" : undefined}
                >
                  <span className="contact-icon" aria-hidden="true">
                    <ContactIcon name={link.id} size={20} />
                  </span>
                  <span className="contact-text">
                    <span className="contact-label">{link.label}</span>
                    <span className="contact-value">{link.value}</span>
                  </span>
                  {link.external ? (
                    <span className="contact-arrow" aria-hidden="true">
                      <ArrowUpRight size={17} />
                    </span>
                  ) : null}
                </a>
              ))}
            </div>
          </div>

          <div className="contact-visual">
            <img
              className="contact-photo"
              src="/images/lets%20connect%20image.png"
              alt="Srimathi working on a laptop"
              width={1200}
              height={1600}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
