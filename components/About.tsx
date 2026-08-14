import { portfolio } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";
import Magnetic from "@/components/Magnetic";

export default function About() {
  const { name, shortName, about } = portfolio;

  return (
    <section id="about" className="about-section">
      <div className="about-inner">
        {/* Left: Visual card */}
        <ScrollReveal>
          <div className="about-card">
            <div className="about-initials" aria-hidden="true">
              {shortName}
            </div>
            <div className="about-stats">
              <div className="about-stat">
                <span className="about-stat-num">6+</span>
                <span className="about-stat-label">Years of Experience</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-num">50+</span>
                <span className="about-stat-label">Brand Films Produced</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-num">2</span>
                <span className="about-stat-label">Industry Awards</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Right: Text content */}
        <ScrollReveal delay={150}>
          <div className="about-text">
            <p className="section-eyebrow">About Me</p>
            <h2 className="section-title">{name}</h2>
            <p>{about}</p>
            <Magnetic strength={12}>
              <a href="#contact" className="btn-primary">
                Get In Touch
              </a>
            </Magnetic>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
