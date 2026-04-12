import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import Stars from "./Stars";

export default function ProductCard({ product }) {
  const { dispatch, cart } = useCart();
  const inCart = cart.find(i => i.id === product.id);
  const [added, setAdded] = useState(false);
  const [wish, setWish] = useState(false);

  function handleAdd(e) {
    e.stopPropagation();
    dispatch({ type: "ADD", product });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  const badgeColors = { "Bestseller": "#7c3aed", "New": "#059669", "Sale": "#dc2626", "Hot": "#ea580c" };

  return (
    <div style={{
      background: "#111118", borderRadius: 16, overflow: "hidden",
      display: "flex", flexDirection: "column",
      border: "1px solid rgba(255,255,255,0.07)",
      transition: "transform 0.25s, border-color 0.25s, box-shadow 0.25s",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.borderColor = "rgba(167,139,250,0.35)"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(124,58,237,0.15)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ height: 200, background: product.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, position: "relative" }}>
        <span style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.5))" }}>{product.emoji}</span>
        {product.badge && (
          <span style={{ position: "absolute", top: 12, left: 12, background: badgeColors[product.badge] || "#374151", color: "#fff", fontSize: 9, fontWeight: 800, borderRadius: 4, padding: "3px 9px", letterSpacing: "1px", textTransform: "uppercase" }}>
            {product.badge}
          </span>
        )}
        <button onClick={e => { e.stopPropagation(); setWish(w => !w); }} style={{
          position: "absolute", top: 10, right: 10, background: "rgba(0,0,0,0.45)", border: "none", borderRadius: "50%",
          width: 32, height: 32, cursor: "pointer", fontSize: 15,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: wish ? "#ef4444" : "#9ca3af",
        }}>{wish ? "♥" : "♡"}</button>
      </div>

      <div style={{ padding: "16px", flex: 1, display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 10, color: "#6b7280", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 700 }}>{product.category}</span>
        <p style={{ margin: "5px 0 4px", fontWeight: 700, fontSize: 14, lineHeight: 1.35, color: "#f9fafb" }}>{product.name}</p>
        <p style={{ margin: "0 0 8px", fontSize: 12, color: "#6b7280", lineHeight: 1.4 }}>{product.desc}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
          <Stars rating={product.rating} />
          <span style={{ fontSize: 11, color: "#6b7280" }}>{product.rating} ({product.reviews.toLocaleString()})</span>
        </div>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 19, fontWeight: 800, color: "#fff", fontFamily: "'Syne', sans-serif" }}>
            Rs.{product.price.toLocaleString()}
          </span>
          <button onClick={handleAdd} style={{
            background: added ? "#059669" : inCart ? "rgba(124,58,237,0.2)" : "linear-gradient(135deg,#7c3aed,#a78bfa)",
            color: added ? "#fff" : inCart ? "#a78bfa" : "#fff",
            border: inCart && !added ? "1px solid rgba(167,139,250,0.4)" : "none",
            borderRadius: 8, padding: "8px 16px", cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 12, transition: "all 0.25s",
          }}>
            {added ? "✓ Added!" : inCart ? "+ More" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}