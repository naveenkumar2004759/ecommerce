import { useState, useEffect } from "react";

export default function HeroBanner({ setCategory }) {
  const [active, setActive] = useState(0);
  const slides = [
    { tag: "New Arrivals", title: "Audio That\nTransports You", sub: "Premium headphones from Rs.1,999", cat: "Electronics", bg: "linear-gradient(135deg,#0f0c29,#302b63,#24243e)", accent: "#a78bfa", emoji: "🎧" },
    { tag: "Limited Stock", title: "Kitchen\nMastery",          sub: "Chef-grade tools for home cooks",   cat: "Kitchen",     bg: "linear-gradient(135deg,#1a0a00,#3d1f00,#5a3010)", accent: "#f5a623", emoji: "🔪" },
    { tag: "Trending Now", title: "Dress With\nIntent",         sub: "Wardrobe essentials reimagined",     cat: "Apparel",     bg: "linear-gradient(135deg,#0a1628,#1a2d4e,#0a1628)", accent: "#60a5fa", emoji: "👔" },
  ];
  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % slides.length), 4000);
    return () => clearInterval(t);
  }, []);
  const s = slides[active];

  return (
    <div style={{
      background: s.bg, borderRadius: 20, margin: "24px 24px 0",
      padding: "52px 56px", display: "flex", alignItems: "center",
      justifyContent: "space-between", overflow: "hidden", position: "relative",
      minHeight: 270, transition: "background 0.8s ease",
    }}>
      <div style={{ position: "absolute", right: -60, top: -60, width: 320, height: 320, borderRadius: "50%", background: `${s.accent}18` }} />
      <div style={{ position: "absolute", right: 40, top: 40, width: 160, height: 160, borderRadius: "50%", background: `${s.accent}12` }} />

      <div style={{ zIndex: 1 }}>
        <span style={{ display: "inline-block", background: `${s.accent}22`, color: s.accent, fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", borderRadius: 20, padding: "4px 14px", marginBottom: 16, border: `1px solid ${s.accent}44` }}>
          {s.tag}
        </span>
        <h1 style={{ margin: "0 0 12px", color: "#fff", fontSize: 42, fontWeight: 900, lineHeight: 1.1, letterSpacing: "-1.5px", whiteSpace: "pre-line", fontFamily: "'Syne', sans-serif" }}>
          {s.title}
        </h1>
        <p style={{ color: "#9ca3af", margin: "0 0 24px", fontSize: 15 }}>{s.sub}</p>
        <button onClick={() => setCategory(s.cat)} style={{ background: s.accent, color: "#fff", border: "none", borderRadius: 10, padding: "12px 28px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14 }}>
          Shop {s.cat} →
        </button>
      </div>

      <div style={{ fontSize: 140, opacity: 0.18, userSelect: "none", position: "absolute", right: 80, top: "50%", transform: "translateY(-50%)" }}>
        {s.emoji}
      </div>

      <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 6 }}>
        {slides.map((_, i) => (
          <div key={i} onClick={() => setActive(i)} style={{ width: i === active ? 24 : 6, height: 6, borderRadius: 3, background: i === active ? s.accent : "rgba(255,255,255,0.3)", cursor: "pointer", transition: "all 0.3s" }} />
        ))}
      </div>
    </div>
  );
}