import { useCart } from "@/contexts/CartContext";
import { useRouter } from "next/router";

export default function CartPage() {
  const { cart, dispatch, total } = useCart();
  const router = useRouter();
  const shipping = total >= 2000 ? 0 : 149;
  const grand = total + shipping;

  if (cart.length === 0) return (
    <div style={{ background: "#08080c", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ fontSize: 80, marginBottom: 16 }}>🛒</div>
      <h2 style={{ color: "#fff", fontWeight: 800, marginBottom: 8, fontFamily: "'Syne', sans-serif" }}>Your cart is empty</h2>
      <p style={{ color: "#6b7280", marginBottom: 28 }}>Looks like you haven't added anything yet.</p>
      <button onClick={() => router.push("/")} style={{ background: "linear-gradient(135deg,#7c3aed,#a78bfa)", color: "#fff", border: "none", borderRadius: 10, padding: "13px 32px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 15 }}>
        Start Shopping
      </button>
    </div>
  );

  return (
    <div style={{ background: "#08080c", minHeight: "100vh", padding: "32px 24px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <h2 style={{ color: "#fff", fontWeight: 900, fontSize: 30, letterSpacing: "-1px", marginBottom: 24, fontFamily: "'Syne', sans-serif" }}>
          Shopping Cart <span style={{ color: "#6b7280", fontSize: 18, fontWeight: 500 }}>({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
          {cart.map(item => (
            <div key={item.id} style={{ background: "#111118", borderRadius: 14, padding: "16px 20px", display: "flex", alignItems: "center", gap: 16, border: "1px solid rgba(255,255,255,0.07)" }}>
              <div style={{ width: 68, height: 68, borderRadius: 12, background: item.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, flexShrink: 0 }}>{item.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: "#f9fafb", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</p>
                <p style={{ margin: "3px 0 0", color: "#6b7280", fontSize: 12 }}>Rs.{item.price.toLocaleString()} x {item.qty}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {["-","","+"].map((ch, idx) => idx === 1 ? (
                  <span key="mid" style={{ width: 24, textAlign: "center", fontWeight: 700, color: "#fff" }}>{item.qty}</span>
                ) : (
                  <button key={ch} onClick={() => dispatch({ type: idx === 0 ? "DEC" : "INC", id: item.id })} style={{ width: 30, height: 30, borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.04)", color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 16 }}>{ch}</button>
                ))}
              </div>
              <span style={{ fontWeight: 800, color: "#a78bfa", fontSize: 16, minWidth: 80, textAlign: "right" }}>Rs.{(item.price * item.qty).toLocaleString()}</span>
              <button onClick={() => dispatch({ type: "REMOVE", id: item.id })} style={{ background: "none", border: "none", color: "#4b5563", cursor: "pointer", fontSize: 18 }}>✕</button>
            </div>
          ))}
        </div>

        <div style={{ background: "#111118", borderRadius: 16, padding: "24px", border: "1px solid rgba(167,139,250,0.2)" }}>
          <h3 style={{ color: "#fff", margin: "0 0 20px", fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>Order Summary</h3>
          {[["Subtotal", `Rs.${total.toLocaleString()}`], ["Shipping", shipping === 0 ? "Free!" : `Rs.${shipping}`]].map(([l, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 14 }}>
              <span style={{ color: "#6b7280" }}>{l}</span>
              <span style={{ color: l === "Shipping" && shipping === 0 ? "#10b981" : "#d1d5db", fontWeight: 600 }}>{v}</span>
            </div>
          ))}
          <div style={{ height: 1, background: "rgba(255,255,255,0.07)", margin: "16px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>Total</span>
            <span style={{ color: "#a78bfa", fontWeight: 900, fontSize: 22, fontFamily: "'Syne', sans-serif" }}>Rs.{grand.toLocaleString()}</span>
          </div>
          {total < 2000 && (
            <p style={{ color: "#f5a623", fontSize: 12, margin: "0 0 16px", textAlign: "center" }}>
              Add Rs.{(2000 - total).toLocaleString()} more for free shipping!
            </p>
          )}
          <button onClick={() => router.push("/checkout")} style={{ width: "100%", background: "linear-gradient(135deg,#7c3aed,#a78bfa)", color: "#fff", border: "none", borderRadius: 12, padding: "15px", fontFamily: "'DM Sans', sans-serif", fontWeight: 800, fontSize: 16, cursor: "pointer" }}>
            Checkout · Rs.{grand.toLocaleString()} →
          </button>
        </div>
      </div>
    </div>
  );
}