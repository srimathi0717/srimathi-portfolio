import About from "./components/About";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ParticleBackground from "./components/ParticleBackground";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Skills from "./components/Skills";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <ParticleBackground theme={theme} />

      <div className="site-shell">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main id="main" tabIndex={-1}>
          <Hero />
          <Services />
          <About />
          <Projects />
          <Experience />
          <Education />
          <Achievements />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
