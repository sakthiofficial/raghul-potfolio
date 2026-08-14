import { portfolio } from "@/data/portfolio";

const tickerItems = [...portfolio.specialization, "Motion Design", "Brand Films", "AI Visual Creation", "6+ Years", "Chennai, India"];

export default function Ticker() {
  // Duplicate for seamless loop
  const doubled = [...tickerItems, ...tickerItems];

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="ticker-item">
            {item}
            <span className="ticker-dot" />
          </span>
        ))}
      </div>
    </div>
  );
}
