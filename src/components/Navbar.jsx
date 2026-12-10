import { useEffect, useState } from "react";
import { navLinks, profile, ui } from "../data";
import { Close, Menu, Moon, Sun } from "./Icons";

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = [
      ...navLinks.map((link) => document.getElementById(link.id)),
      document.getElementById("achievements"),
    ]
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || !sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a className="brand" href="#top" aria-label={`${profile.brandFirst} ${profile.brandLast}, back to top`}>
          <span>{profile.brandFirst}</span>{" "}
          <span className="brand-accent">{profile.brandLast}</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={activeSection === link.id ? "is-active" : undefined}
              aria-current={activeSection === link.id ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? ui.themeLight : ui.themeDark}
            title={theme === "dark" ? ui.themeLight : ui.themeDark}
            aria-pressed={theme === "light"}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            className="icon-button menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? ui.closeMenu : ui.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <Close size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">
          <div className="container">
            {navLinks.map((link, index) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={closeMenu}
                className={activeSection === link.id ? "is-active" : undefined}
                aria-current={activeSection === link.id ? "location" : undefined}
                style={{ "--menu-index": index }}
              >
                <span>{link.label}</span>
                <span aria-hidden="true">0{index + 1}</span>
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
