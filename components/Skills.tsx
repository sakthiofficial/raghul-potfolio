import { portfolio } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";

export default function Skills() {
  const { skillGroups } = portfolio;

  return (
    <section id="skills" className="skills-section">
      <div className="skills-inner">
        <ScrollReveal>
          <div className="skills-header">
            <p className="section-eyebrow">Skills</p>
            <h2 className="section-title">Tools &amp; Craft</h2>
          </div>
        </ScrollReveal>

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <ScrollReveal key={group.group} delay={i * 100}>
              <div className="skills-card">
                <span className="skills-card-icon" aria-hidden="true">
                  {group.icon}
                </span>
                <p className="skills-card-name">{group.group}</p>
                <ul className="skills-list" role="list">
                  {group.items.map((item) => (
                    <li key={item} className="skill-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
