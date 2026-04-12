import Link from "next/link";
import { useRouter } from "next/router";
import { useCart } from "@/contexts/CartContext";
import { CATEGORIES } from "@/data/products";

export default function Navbar() {
  const { count } = useCart();
  const router = useRouter();
  const isShop = router.pathname === "/";

  return (
    <nav style={{
      background: "rgba(8,8,12,0.97)", backdropFilter: "blur(12px)",
      padding: "0 32px", height: 64,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 200,
      borderBottom: "1px solid rgba(255,255,255,0.07)",
    }}>
      <Link href="/" style={{ textDecoration: 'none' }}>
        <div style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg,#a78bfa,#7c3aed)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
          }}>◆</div>
          <span style={{ color: "#fff", fontSize: 17, fontWeight: 900, letterSpacing: "-0.5px", fontFamily: "'Syne', sans-serif" }}>
            NOVA<span style={{ color: "#a78bfa" }}>MART</span>
          </span>
        </div>
      </Link>

      <div style={{ display: "flex", gap: 28 }}>
        {CATEGORIES.slice(0, 5).map(cat => (
          <span key={cat} onClick={() => { if(!isShop) router.push("/"); }} style={{ color: "#9ca3af", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>{cat}</span>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        {!isShop && (
          <button onClick={() => router.push("/")} style={{ background: "none", border: "none", color: "#9ca3af", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>← Shop</button>
        )}
        <button onClick={() => router.push("/cart")} style={{
          background: count > 0 ? "linear-gradient(135deg,#7c3aed,#a78bfa)" : "rgba(255,255,255,0.08)",
          border: "none", borderRadius: 24, padding: "9px 20px",
          cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 700, color: "#fff",
          display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s",
        }}>
          Cart {count > 0 && <span style={{ background: "rgba(255,255,255,0.25)", borderRadius: 10, padding: "1px 7px", fontSize: 11, fontWeight: 800 }}>{count}</span>}
        </button>
      </div>
    </nav>
  );
}