import { portfolio } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";

const trophyIcons = ["🏆", "🎖️"];

export default function Awards() {
  const { awards } = portfolio;

  return (
    <section id="awards" className="awards-section">
      <div className="awards-inner">
        <ScrollReveal>
          <div className="awards-header">
            <p className="section-eyebrow">Recognition</p>
            <h2 className="section-title">Awards</h2>
          </div>
        </ScrollReveal>

        <div className="awards-grid">
          {awards.map((award, i) => (
            <ScrollReveal key={award.title} delay={i * 100}>
              <div className="award-card">
                <span className="award-icon" aria-hidden="true">
                  {trophyIcons[i % trophyIcons.length]}
                </span>
                <div>
                  <h3 className="award-title">{award.title}</h3>
                  <p className="award-year">{award.year}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
