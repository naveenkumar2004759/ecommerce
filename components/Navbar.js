import Link from "next/link";
import { useRouter } from "next/router";
import { useCart } from "@/contexts/CartContext";
import { CATEGORIES } from "@/data/products";

export default function Navbar() {
  const { count } = useCart();
  const router = useRouter();
  const isShop = router.pathname === "/";

  return (
    <nav className="site-navbar">
      <Link href="/" style={{ textDecoration: "none" }}>
        <div className="site-navbar__brand">
          <div className="site-navbar__logo-mark">{"\u25C6"}</div>
          <span className="site-navbar__brand-text">
            NOVA<span style={{ color: "#a78bfa" }}>MART</span>
          </span>
        </div>
      </Link>

      <div className="site-navbar__links">
        {CATEGORIES.slice(0, 5).map((cat) => (
          <span
            key={cat}
            className="site-navbar__link"
            onClick={() => {
              if (!isShop) router.push("/");
            }}
          >
            {cat}
          </span>
        ))}
      </div>

      <div className="site-navbar__actions">
        {!isShop && (
          <button
            className="site-navbar__back-button"
            onClick={() => router.push("/")}
          >
            {"\u2190"} Shop
          </button>
        )}
        <button
          className="site-navbar__cart-button"
          onClick={() => router.push("/cart")}
          style={{
            background:
              count > 0
                ? "linear-gradient(135deg,#7c3aed,#a78bfa)"
                : "rgba(255,255,255,0.08)",
          }}
        >
          Cart{" "}
          {count > 0 && <span className="site-navbar__cart-count">{count}</span>}
        </button>
      </div>
    </nav>
  );
}
