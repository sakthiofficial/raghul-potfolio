import { portfolio } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";

export default function Experience() {
  const { experiences } = portfolio;

  return (
    <section id="experience" className="exp-section">
      <div className="exp-inner">
        {/* Left: Sticky header */}
        <div className="exp-header">
          <ScrollReveal>
            <p className="section-eyebrow">Experience</p>
            <h2 className="section-title">Career Journey</h2>
            <p className="section-subtitle">
              A path shaped by creativity, craft, and a relentless pursuit of visual excellence.
            </p>
          </ScrollReveal>
        </div>

        {/* Right: Timeline */}
        <div className="exp-timeline">
          {experiences.map((exp, i) => (
            <ScrollReveal key={`${exp.company}-${i}`} delay={i * 100}>
              <div className="exp-item">
                <p className="exp-duration">{exp.duration}</p>
                <h3 className="exp-company">{exp.company}</h3>
                <p className="exp-role">{exp.role}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
