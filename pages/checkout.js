import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { useRouter } from "next/router";

export default function CheckoutPage() {
  const { cart, dispatch, total } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [payMethod, setPayMethod] = useState("card");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", pin: "", card: "", expiry: "", cvv: "", upi: "" });
  const shipping = total >= 2000 ? 0 : 149;
  const grand = total + shipping;

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })); }
  function placeOrder() { setStep(3); dispatch({ type: "CLEAR" }); }

  const inp = { width: "100%", padding: "11px 14px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.05)", fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#f9fafb", outline: "none", boxSizing: "border-box" };
  const lbl = { fontSize: 11, fontWeight: 700, color: "#6b7280", marginBottom: 6, display: "block", textTransform: "uppercase", letterSpacing: "0.8px" };

  if (step === 3) return (
    <div style={{ background: "#08080c", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <div style={{ fontSize: 80, marginBottom: 16 }}>🎉</div>
        <h2 style={{ color: "#fff", fontWeight: 900, fontSize: 32, fontFamily: "'Syne', sans-serif", margin: "0 0 10px" }}>Order Confirmed!</h2>
        <p style={{ color: "#9ca3af", lineHeight: 1.7, marginBottom: 28 }}>
          Thanks <strong style={{ color: "#a78bfa" }}>{form.name || "there"}</strong>! We'll send updates to <strong style={{ color: "#a78bfa" }}>{form.email || "your email"}</strong>.
        </p>
        <div style={{ background: "#111118", borderRadius: 14, padding: "18px 24px", marginBottom: 28, border: "1px solid rgba(167,139,250,0.2)", display: "flex", justifyContent: "space-between" }}>
          <div>
            <p style={{ margin: 0, color: "#6b7280", fontSize: 12 }}>Order ID</p>
            <p style={{ margin: "4px 0 0", color: "#fff", fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>#NVM{Math.floor(100000 + Math.random() * 900000)}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ margin: 0, color: "#6b7280", fontSize: 12 }}>Amount Paid</p>
            <p style={{ margin: "4px 0 0", color: "#a78bfa", fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>Rs.{grand.toLocaleString()}</p>
          </div>
        </div>
        <button onClick={() => router.push("/")} style={{ background: "linear-gradient(135deg,#7c3aed,#a78bfa)", color: "#fff", border: "none", borderRadius: 12, padding: "13px 32px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 15 }}>
          Continue Shopping
        </button>
      </div>
    </div>
  );

  return (
    <div className="page-padding" style={{ background: "#08080c", minHeight: "100vh", padding: "32px 24px" }}>
      <div className="checkout-grid" style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 300px", gap: 24, alignItems: "start" }}>
        <div>
          {/* Steps indicator */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 28 }}>
            {["Delivery", "Payment"].map((label, idx) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 30, height: 30, borderRadius: "50%", fontWeight: 800, fontSize: 13, background: step > idx + 1 ? "#10b981" : step === idx + 1 ? "linear-gradient(135deg,#7c3aed,#a78bfa)" : "rgba(255,255,255,0.08)", color: step >= idx + 1 ? "#fff" : "#4b5563", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {step > idx + 1 ? "✓" : idx + 1}
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: step === idx + 1 ? "#fff" : "#4b5563" }}>{label}</span>
                {idx === 0 && <div style={{ width: 40, height: 2, background: step > 1 ? "#7c3aed" : "rgba(255,255,255,0.1)", margin: "0 4px" }} />}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <h3 style={{ color: "#fff", margin: "0 0 4px", fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>Delivery Details</h3>
              <div className="checkout-form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div><label style={lbl}>Full Name</label><input style={inp} name="name" value={form.name} onChange={handleChange} placeholder="Arjun Kumar" /></div>
                <div><label style={lbl}>Email</label><input style={inp} name="email" value={form.email} onChange={handleChange} placeholder="arjun@email.com" /></div>
              </div>
              <div><label style={lbl}>Phone</label><input style={inp} name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" /></div>
              <div><label style={lbl}>Address</label><input style={inp} name="address" value={form.address} onChange={handleChange} placeholder="Flat / House No, Street" /></div>
              <div className="checkout-form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div><label style={lbl}>City</label><input style={inp} name="city" value={form.city} onChange={handleChange} placeholder="Chennai" /></div>
                <div><label style={lbl}>PIN Code</label><input style={inp} name="pin" value={form.pin} onChange={handleChange} placeholder="600001" /></div>
              </div>
              <button onClick={() => setStep(2)} style={{ background: "linear-gradient(135deg,#7c3aed,#a78bfa)", color: "#fff", border: "none", borderRadius: 12, padding: "14px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 800, fontSize: 15, marginTop: 6 }}>
                Continue to Payment →
              </button>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <h3 style={{ color: "#fff", margin: "0 0 4px", fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>Payment Details</h3>
              <div style={{ background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.3)", borderRadius: 10, padding: "10px 16px", fontSize: 12, color: "#f5a623", fontWeight: 600 }}>
                Demo store — no real payment processed
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[["card","Card"],["upi","UPI"],["netbanking","Net Banking"],["cod","Cash on Delivery"]].map(([val, label]) => (
                  <button key={val} onClick={() => setPayMethod(val)} style={{ padding: "8px 16px", borderRadius: 24, border: "1px solid", borderColor: payMethod === val ? "#7c3aed" : "rgba(255,255,255,0.1)", background: payMethod === val ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.04)", color: payMethod === val ? "#a78bfa" : "#6b7280", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>
                    {label}
                  </button>
                ))}
              </div>
              {payMethod === "card" && <>
                <div><label style={lbl}>Card Number</label><input style={inp} name="card" value={form.card} onChange={handleChange} placeholder="4242 4242 4242 4242" maxLength={19} /></div>
                <div className="checkout-form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div><label style={lbl}>Expiry</label><input style={inp} name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/YY" maxLength={5} /></div>
                  <div><label style={lbl}>CVV</label><input style={inp} name="cvv" value={form.cvv} onChange={handleChange} placeholder="123" maxLength={3} /></div>
                </div>
              </>}
              {payMethod === "upi" && <div><label style={lbl}>UPI ID</label><input style={inp} name="upi" value={form.upi} onChange={handleChange} placeholder="arjun@upi" /></div>}
              {(payMethod === "netbanking" || payMethod === "cod") && (
                <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "16px", border: "1px solid rgba(255,255,255,0.07)", color: "#9ca3af", fontSize: 13 }}>
                  {payMethod === "netbanking" ? "You will be redirected to your bank portal." : `Pay Rs.${grand.toLocaleString()} in cash on delivery.`}
                </div>
              )}
              <button onClick={placeOrder} style={{ background: "linear-gradient(135deg,#059669,#10b981)", color: "#fff", border: "none", borderRadius: 12, padding: "14px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 800, fontSize: 15, marginTop: 6 }}>
                Place Order · Rs.{grand.toLocaleString()}
              </button>
            </div>
          )}
        </div>

        {/* Summary */}
        <div style={{ background: "#111118", borderRadius: 16, padding: "20px", border: "1px solid rgba(255,255,255,0.07)", position: "sticky", top: 80 }}>
          <h3 style={{ color: "#fff", margin: "0 0 16px", fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>Summary</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 280, overflowY: "auto", marginBottom: 16 }}>
            {cart.map(item => (
              <div key={item.id} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: item.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{item.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: 12, color: "#d1d5db", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, color: "#6b7280" }}>x{item.qty}</p>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#a78bfa" }}>Rs.{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div style={{ height: 1, background: "rgba(255,255,255,0.07)", margin: "12px 0" }} />
          {[["Subtotal", `Rs.${total.toLocaleString()}`], ["Shipping", shipping === 0 ? "Free" : `Rs.${shipping}`]].map(([l, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
              <span style={{ color: "#6b7280" }}>{l}</span>
              <span style={{ color: l === "Shipping" && shipping === 0 ? "#10b981" : "#d1d5db", fontWeight: 600 }}>{v}</span>
            </div>
          ))}
          <div style={{ height: 1, background: "rgba(255,255,255,0.07)", margin: "12px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Total</span>
            <span style={{ color: "#a78bfa", fontWeight: 900, fontSize: 20, fontFamily: "'Syne', sans-serif" }}>Rs.{grand.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}