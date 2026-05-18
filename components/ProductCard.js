import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import Stars from "./Stars";

export default function ProductCard({ product }) {
  const { dispatch, cart } = useCart();
  const inCart = cart.find((item) => item.id === product.id);
  const [added, setAdded] = useState(false);
  const [wish, setWish] = useState(false);

  function handleAdd(event) {
    event.stopPropagation();
    dispatch({ type: "ADD", product });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  const badgeColors = {
    Bestseller: "#7c3aed",
    New: "#059669",
    Sale: "#dc2626",
    Hot: "#ea580c",
  };

  return (
    <div
      className="product-card"
      onMouseEnter={(event) => {
        event.currentTarget.style.transform = "translateY(-6px)";
        event.currentTarget.style.borderColor = "rgba(167,139,250,0.35)";
        event.currentTarget.style.boxShadow = "0 20px 50px rgba(124,58,237,0.15)";
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = "translateY(0)";
        event.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
        event.currentTarget.style.boxShadow = "none";
      }}
    >
      <div
        className="product-card__visual"
        style={{
          background: product.bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 80,
        }}
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority={product.id === 1}
            sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 25vw"
            className="product-card__image"
          />
        ) : (
          <span style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.5))" }}>
            {product.emoji}
          </span>
        )}
        {product.badge && (
          <span
            className="product-card__badge"
            style={{ background: badgeColors[product.badge] || "#374151" }}
          >
            {product.badge}
          </span>
        )}
        <button
          className="product-card__wish"
          onClick={(event) => {
            event.stopPropagation();
            setWish((value) => !value);
          }}
          style={{ color: wish ? "#ef4444" : "#9ca3af" }}
        >
          {wish ? "\u2665" : "\u2661"}
        </button>
      </div>

      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <p className="product-card__title">{product.name}</p>
        <p className="product-card__desc">{product.desc}</p>
        <div className="product-card__rating">
          <Stars rating={product.rating} />
          <span className="product-card__reviews">
            {product.rating} ({product.reviews.toLocaleString()})
          </span>
        </div>
        <div className="product-card__footer">
          <span className="product-card__price">
            Rs.{product.price.toLocaleString()}
          </span>
          <button
            className="product-card__cta"
            onClick={handleAdd}
            style={{
              background: added
                ? "#059669"
                : inCart
                  ? "rgba(124,58,237,0.2)"
                  : "linear-gradient(135deg,#7c3aed,#a78bfa)",
              color: added ? "#fff" : inCart ? "#a78bfa" : "#fff",
              border:
                inCart && !added
                  ? "1px solid rgba(167,139,250,0.4)"
                  : "none",
            }}
          >
            {added ? "\u2713 Added!" : inCart ? "+ More" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
