export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  gradient: string;
  mobileImage?: string;
  wide?: boolean;
  videoUrl?: string;
};

export type Experience = {
  company: string;
  role: string;
  duration: string;
};

export type SkillGroup = {
  group: string;
  icon: string;
  items: string[];
};

export type Award = {
  title: string;
  year: string;
};

export type Social = {
  label: string;
  url: string;
};

export type PortfolioData = {
  name: string;
  shortName: string;
  title: string;
  specialization: string[];
  heroHeadline: string;
  heroDescription: string;
  about: string;
  email: string;
  phone: string;
  location: string;
  socials: Social[];
  projects: Project[];
  experiences: Experience[];
  skillGroups: SkillGroup[];
  awards: Award[];
};

export const portfolio: PortfolioData = {
  name: "Ragul Ruban Raj",
  shortName: "RR",
  title: "Creative Visual Storyteller",
  specialization: ["Motion Design", "Brand Films", "AI Visual Creation"],
  heroHeadline: "Turning Ideas Into Motion-Driven Stories",
  heroDescription:"With over 6 years of experience in cinematic motion graphics, brand films, and AI-powered visual content, I transform ideas into compelling visual stories that captivate audiences and elevate brands.",
  about:
    "I am a Creative Visual Storyteller with 6+ years of experience in motion graphics, animation, visual storytelling, and AI-assisted content creation. My journey spans VFX, animation, television commercials, real estate marketing campaigns, and digital advertising. I specialize in transforming ideas into compelling visual experiences through motion design, brand films, and emerging creative technologies.",
  email: "raahulportfolio@gmail.com",
  phone: "+91 79040 88567",
  location: "Chennai, India",
  socials: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ragul-ruban-raj-9a91031a1",
    },
  ],
  projects: [
    {
      id: "casamia-tvc",
      title: "Casagrand – Casamia",
      category: "The First Reveal",
      year: "Launch Teaser",
      gradient: "linear-gradient(135deg, #1a0e08 0%, #3d1c0d 40%, #6b3520 70%, #8b4513 100%)",
      mobileImage: "/MobileProjectThumbnail/ChatGPT Image Jul 20, 2026 at 05_24_18 PM.png",
      wide: true,
      videoUrl: "https://www.youtube-nocookie.com/embed/dX-G5uytUfo?autoplay=1&rel=0",
    },
    {
      id: "casagrand-avenue-park",
      title: "Casagrand — Vivacity",
      category: "From Concept to Campaign",
      year: "Digital TVC Launch Film",
      gradient: "linear-gradient(135deg, #071410 0%, #0d2c1e 40%, #1a4a32 70%, #2d6b47 100%)",
      mobileImage: "/MobileProjectThumbnail/vivacity.png",
      wide: true,
      videoUrl: "https://www.youtube-nocookie.com/embed/cYPeekxLbgU?autoplay=1&rel=0",

     

    },
    {
      id: "casagrand-cloud9",
      title: "Casagrand – Suncity",
      category: "Beyond the Walkthrough",
      year: "Digital Brand Film",
      gradient: "linear-gradient(135deg, #080d1a 0%, #0f1f3a 40%, #1a3a6b 70%, #2655a0 100%)",
      mobileImage: "/MobileProjectThumbnail/suncity.png",
      videoUrl: "https://www.youtube-nocookie.com/embed/gmDs3-C4y1g?autoplay=1&rel=0",

    },
    {
      id: "casagrand-vivacity",
      title: "Urbanrise – The Next Big Thing",
      category: "Project Reveal",
      year: "AI Cinematic Film",
      gradient: "linear-gradient(135deg, #0d0814 0%, #1f0d3a 40%, #3d1a70 70%, #6b35a8 100%)",
      mobileImage: "/MobileProjectThumbnail/next big thing.png",
      videoUrl: "https://www.youtube-nocookie.com/embed/nU0bJLKf2vo?autoplay=1&rel=0",

    },
    {
      id: "palm-springs-digital-film",
      title: "Urbanrise – The Game Changer",
      category: "radio jingle into a vision",
      year: "AI Concept Film",
      gradient: "linear-gradient(135deg, #120906 0%, #2e1508 40%, #5c300f 70%, #9b5722 100%)",
      mobileImage: "/MobileProjectThumbnail/game changer.png",
      videoUrl: "https://www.youtube-nocookie.com/embed/4RoTezUOX2U?autoplay=1&rel=0",

    },
    {
      id: "urbanrise-ai-interior",
      title: "Urbanrise – Spring Tide",
      category: "Life in Spring tide",
      year: "Lifestyle Film",
      gradient: "linear-gradient(135deg, #06101a 0%, #0d2030 40%, #1a4055 70%, #2a6580 100%)",
      mobileImage: "/MobileProjectThumbnail/rone.png",
      videoUrl: "https://www.youtube-nocookie.com/embed/8kXG7pcXQ4c?autoplay=1&rel=0",

    },
    {
      id: "urbanrise-luxury-lifestyle",
      title: "Raaga Professional",
      category: "The grand finale ",
      year: "Event Film & Motion Graphics",
      gradient: "linear-gradient(135deg, #08080f 0%, #100f1f 40%, #1a1a3a 70%, #c9a86c 100%)",
      mobileImage: "/MobileProjectThumbnail/raaga.png",
      wide: true,
      videoUrl: "https://www.youtube-nocookie.com/embed/wfGfTlf_PHg?autoplay=1&rel=0",

    },
    {
      id: "siruseri-campaign",
      title: "Sakti Masala",
      category: "The Manjal Story",
      year: "Digital Brand Campaign",
      gradient: "linear-gradient(135deg, #0c0d12 0%, #161820 40%, #222535 70%, #32374f 100%)",
      mobileImage: "/MobileProjectThumbnail/sakti masala.png",
      wide: true,
      videoUrl: "https://www.youtube-nocookie.com/embed/EGZyr3JdxGY?autoplay=1&rel=0",

    },
  ],
  experiences: [
    {
      company: "Urbanrise",
      role: "Deputy Manager – Creative Visual Storytelling",
      duration: "2025 – Present",
    },
    {
      company: "Casagrand",
      role: "Assistant Manager – Senior Creative Motion Graphics",
      duration: "2022 – 2025",
    },
    {
      company: "IGENE VFX",
      role: "VFX Artist",
      duration: "2020 – 2021",
    },
    {
      company: "Creative Hands",
      role: "2D Animator",
      duration: "2019 – 2020",
    },
  ],
  skillGroups: [
    {
      group: "Motion Design",
      icon: "✦",
      items: ["Adobe After Effects", "Adobe Premiere Pro", "Adobe Audition"],
    },
    {
      group: "Design",
      icon: "◈",
      items: ["Adobe Photoshop", "Adobe Illustrator"],
    },
    {
      group: "AI Tools",
      icon: "⬡",
      items: ["Midjourney", "Runway", "Higgsfield", "AI Video Generation", "Prompt Engineering"],
    },
  ],
  awards: [
    { title: "Best Motion Graphics Artist", year: "2022" },
    { title: "Best TV Commercial", year: "2024" },
  ],
};
