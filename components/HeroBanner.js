import { useEffect, useState } from "react";

export default function HeroBanner({ setCategory }) {
  const [active, setActive] = useState(0);
  const slides = [
    {
      tag: "New Arrivals",
      title: "Audio That\nTransports You",
      sub: "Premium headphones from Rs.1,999",
      cat: "Electronics",
      bg: "linear-gradient(135deg,#0f0c29,#302b63,#24243e)",
      accent: "#a78bfa",
      emoji: "\u{1F3A7}",
    },
    {
      tag: "Limited Stock",
      title: "Kitchen\nMastery",
      sub: "Chef-grade tools for home cooks",
      cat: "Kitchen",
      bg: "linear-gradient(135deg,#1a0a00,#3d1f00,#5a3010)",
      accent: "#f5a623",
      emoji: "\u{1F52A}",
    },
    {
      tag: "Trending Now",
      title: "Dress With\nIntent",
      sub: "Wardrobe essentials reimagined",
      cat: "Apparel",
      bg: "linear-gradient(135deg,#0a1628,#1a2d4e,#0a1628)",
      accent: "#60a5fa",
      emoji: "\u{1F455}",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => setActive((index) => (index + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const activeSlide = slides[active];

  return (
    <div
      className="hero-banner"
      style={{
        background: activeSlide.bg,
        transition: "background 0.8s ease",
      }}
    >
      <div
        className="hero-banner__glow hero-banner__glow--large"
        style={{ background: `${activeSlide.accent}18` }}
      />
      <div
        className="hero-banner__glow hero-banner__glow--small"
        style={{ background: `${activeSlide.accent}12` }}
      />

      <div className="hero-banner__content">
        <span
          className="hero-banner__tag"
          style={{
            background: `${activeSlide.accent}22`,
            color: activeSlide.accent,
            border: `1px solid ${activeSlide.accent}44`,
          }}
        >
          {activeSlide.tag}
        </span>
        <h1 className="hero-banner__title">{activeSlide.title}</h1>
        <p className="hero-banner__subtitle">{activeSlide.sub}</p>
        <button
          className="hero-banner__button"
          onClick={() => setCategory(activeSlide.cat)}
          style={{ background: activeSlide.accent }}
        >
          Shop {activeSlide.cat} {"\u2192"}
        </button>
      </div>

      <div className="hero-banner__emoji">{activeSlide.emoji}</div>

      <div className="hero-banner__dots">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setActive(index)}
            style={{
              width: index === active ? 24 : 6,
              height: 6,
              borderRadius: 3,
              background:
                index === active ? activeSlide.accent : "rgba(255,255,255,0.3)",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
          />
        ))}
      </div>
    </div>
  );
}
