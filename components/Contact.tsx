"use client";

import { portfolio } from "@/data/portfolio";
import ScrollReveal from "@/components/ScrollReveal";

const isIPhoneUser = () => {
  if (typeof window === "undefined") return false;
  return /iPhone|iPad|iPod/.test(navigator.userAgent);
};

const getEmailHref = (email: string) => {
  if (isIPhoneUser()) {
    return `googlegmail://co?to=${email}`;
  }
  return `mailto:${email}`;
};

const contactCards = [
  {
    icon: "✉",
    label: "Email",
    getValue: (p: typeof portfolio) => p.email,
    getHref: (p: typeof portfolio) => getEmailHref(p.email),
  },
  {
    icon: "☎",
    label: "Phone",
    getValue: (p: typeof portfolio) => p.phone,
    getHref: (p: typeof portfolio) => `tel:${p.phone.replace(/\s/g, "")}`,
  },
  {
    icon: "◉",
    label: "WhatsApp",
    getValue: () => "Chat on WhatsApp",
    getHref: (p: typeof portfolio) =>
      `https://wa.me/${p.phone.replace(/\D/g, "")}?text=${encodeURIComponent("Hi Ragul, I'd like to discuss a project with you.")}`,
    external: true,
  },
];

export default function Contact() {
  const { socials } = portfolio;

  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner">
        {/* Left: Headline + socials */}
        <ScrollReveal>
          <div>
            <p className="section-eyebrow">Contact</p>
            <h2 className="contact-headline">
              Let&apos;s Create Something{" "}
              <em>Meaningful</em>
            </h2>
            <p className="contact-desc">
              Available for full-time opportunities, freelance projects, creative collaborations,
              and brand storytelling engagements.
            </p>
            <div className="contact-socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  className="contact-social-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Right: Contact info cards */}
        <ScrollReveal delay={150}>
          <div className="contact-info">
            {contactCards.map((card) => (
              <a
                key={card.label}
                className="contact-info-card"
                href={card.getHref(portfolio)}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noreferrer" : undefined}
                aria-label={`${card.label}: ${card.getValue(portfolio)}`}
              >
                <div className="contact-info-icon" aria-hidden="true">
                  {card.icon}
                </div>
                <div>
                  <p className="contact-info-label">{card.label}</p>
                  <p className="contact-info-value">{card.getValue(portfolio)}</p>
                </div>
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
