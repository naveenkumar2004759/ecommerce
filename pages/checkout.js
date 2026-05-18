import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { useRouter } from "next/router";

export default function CheckoutPage() {
  const { cart, dispatch, total } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [payMethod, setPayMethod] = useState("card");
  const [placedOrder, setPlacedOrder] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pin: "",
    card: "",
    expiry: "",
    cvv: "",
    upi: "",
  });
  const hasItems = cart.length > 0;
  const shipping = hasItems && total < 2000 ? 149 : 0;
  const grand = total + shipping;

  function handleChange(event) {
    setForm((value) => ({ ...value, [event.target.name]: event.target.value }));
  }

  function placeOrder() {
    if (!hasItems) {
      return;
    }

    setPlacedOrder({
      email: form.email || "your email",
      name: form.name || "there",
      orderId: `#NVM${Math.floor(100000 + Math.random() * 900000)}`,
      total: grand,
    });
    dispatch({ type: "CLEAR" });
  }

  const inputStyle = {
    width: "100%",
    padding: "11px 14px",
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 14,
    color: "#f9fafb",
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle = {
    fontSize: 11,
    fontWeight: 700,
    color: "#6b7280",
    marginBottom: 6,
    display: "block",
    textTransform: "uppercase",
    letterSpacing: "0.8px",
  };

  if (placedOrder) {
    return (
      <div
        className="checkout-success screen-shell screen-shell--center"
        style={{
          background: "#08080c",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div className="checkout-success__card">
          <div style={{ fontSize: 80, marginBottom: 16 }}>{"\u{1F389}"}</div>
          <h2 className="checkout-success__title">Order Confirmed!</h2>
          <p className="checkout-success__copy">
            Thanks{" "}
            <strong style={{ color: "#a78bfa" }}>{placedOrder.name}</strong>!
            We&apos;ll send updates to{" "}
            <strong style={{ color: "#a78bfa" }}>
              {placedOrder.email}
            </strong>
            .
          </p>
          <div className="checkout-success__summary">
            <div>
              <p className="checkout-success__label">Order ID</p>
              <p className="checkout-success__value">{placedOrder.orderId}</p>
            </div>
            <div className="checkout-success__amount">
              <p className="checkout-success__label">Amount Paid</p>
              <p className="checkout-success__total">
                Rs.{placedOrder.total.toLocaleString()}
              </p>
            </div>
          </div>
          <button
            onClick={() => router.push("/")}
            style={{
              background: "linear-gradient(135deg,#7c3aed,#a78bfa)",
              color: "#fff",
              border: "none",
              borderRadius: 12,
              padding: "13px 32px",
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: 15,
            }}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (!hasItems) {
    return (
      <div
        className="checkout-empty-state screen-shell screen-shell--center"
        style={{
          background: "#08080c",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div className="checkout-success__card">
          <div style={{ fontSize: 80, marginBottom: 16 }}>{"\u{1F6D2}"}</div>
          <h2 className="checkout-success__title">Your checkout is empty</h2>
          <p className="checkout-success__copy">
            Add products to your cart before entering the checkout flow.
          </p>
          <button
            onClick={() => router.push("/")}
            style={{
              background: "linear-gradient(135deg,#7c3aed,#a78bfa)",
              color: "#fff",
              border: "none",
              borderRadius: 12,
              padding: "13px 32px",
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: 15,
            }}
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-padding checkout-page">
      <div className="checkout-grid">
        <div>
          <div className="checkout-steps">
            {["Delivery", "Payment"].map((label, index) => (
              <div key={label} className="checkout-step">
                <div
                  className="checkout-step__badge"
                  style={{
                    background:
                      step > index + 1
                        ? "#10b981"
                        : step === index + 1
                          ? "linear-gradient(135deg,#7c3aed,#a78bfa)"
                          : "rgba(255,255,255,0.08)",
                    color: step >= index + 1 ? "#fff" : "#4b5563",
                  }}
                >
                  {step > index + 1 ? "\u2713" : index + 1}
                </div>
                <span
                  className="checkout-step__label"
                  style={{ color: step === index + 1 ? "#fff" : "#4b5563" }}
                >
                  {label}
                </span>
                {index === 0 && (
                  <div
                    className="checkout-step__line"
                    style={{
                      background: step > 1 ? "#7c3aed" : "rgba(255,255,255,0.1)",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="checkout-section">
              <h3 className="checkout-section__title">Delivery Details</h3>
              <div className="checkout-form-grid">
                <div>
                  <label style={labelStyle}>Full Name</label>
                  <input
                    style={inputStyle}
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Arjun Kumar"
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input
                    style={inputStyle}
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="arjun@email.com"
                  />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Phone</label>
                <input
                  style={inputStyle}
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label style={labelStyle}>Address</label>
                <input
                  style={inputStyle}
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Flat / House No, Street"
                />
              </div>
              <div className="checkout-form-grid">
                <div>
                  <label style={labelStyle}>City</label>
                  <input
                    style={inputStyle}
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Chennai"
                  />
                </div>
                <div>
                  <label style={labelStyle}>PIN Code</label>
                  <input
                    style={inputStyle}
                    name="pin"
                    value={form.pin}
                    onChange={handleChange}
                    placeholder="600001"
                  />
                </div>
              </div>
              <button
                className="checkout-primary-button"
                onClick={() => setStep(2)}
              >
                Continue to Payment {"\u2192"}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="checkout-section">
              <h3 className="checkout-section__title">Payment Details</h3>
              <div className="checkout-alert">
                Demo store - no real payment processed
              </div>
              <div className="payment-methods">
                {[
                  ["card", "Card"],
                  ["upi", "UPI"],
                  ["netbanking", "Net Banking"],
                  ["cod", "Cash on Delivery"],
                ].map(([value, label]) => (
                  <button
                    key={value}
                    className="payment-methods__button"
                    onClick={() => setPayMethod(value)}
                    style={{
                      borderColor:
                        payMethod === value
                          ? "#7c3aed"
                          : "rgba(255,255,255,0.1)",
                      background:
                        payMethod === value
                          ? "rgba(124,58,237,0.2)"
                          : "rgba(255,255,255,0.04)",
                      color: payMethod === value ? "#a78bfa" : "#6b7280",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {payMethod === "card" && (
                <>
                  <div>
                    <label style={labelStyle}>Card Number</label>
                    <input
                      style={inputStyle}
                      name="card"
                      value={form.card}
                      onChange={handleChange}
                      placeholder="4242 4242 4242 4242"
                      maxLength={19}
                    />
                  </div>
                  <div className="checkout-form-grid">
                    <div>
                      <label style={labelStyle}>Expiry</label>
                      <input
                        style={inputStyle}
                        name="expiry"
                        value={form.expiry}
                        onChange={handleChange}
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>CVV</label>
                      <input
                        style={inputStyle}
                        name="cvv"
                        value={form.cvv}
                        onChange={handleChange}
                        placeholder="123"
                        maxLength={3}
                      />
                    </div>
                  </div>
                </>
              )}
              {payMethod === "upi" && (
                <div>
                  <label style={labelStyle}>UPI ID</label>
                  <input
                    style={inputStyle}
                    name="upi"
                    value={form.upi}
                    onChange={handleChange}
                    placeholder="arjun@upi"
                  />
                </div>
              )}
              {(payMethod === "netbanking" || payMethod === "cod") && (
                <div className="checkout-info-box">
                  {payMethod === "netbanking"
                    ? "You will be redirected to your bank portal."
                    : `Pay Rs.${grand.toLocaleString()} in cash on delivery.`}
                </div>
              )}
              <button className="checkout-success-button" onClick={placeOrder}>
                Place Order - Rs.{grand.toLocaleString()}
              </button>
            </div>
          )}
        </div>

        <div className="checkout-summary">
          <h3 className="checkout-summary__title">Summary</h3>
          <div className="checkout-summary__items">
            {cart.map((item) => (
              <div key={item.id} className="checkout-summary__item">
                <div
                  className="checkout-summary__thumb"
                  style={{
                    background: item.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                  }}
                >
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="40px"
                      className="checkout-summary__image"
                    />
                  ) : (
                    item.emoji
                  )}
                </div>
                <div className="checkout-summary__copy">
                  <p className="checkout-summary__name">{item.name}</p>
                  <p className="checkout-summary__qty">x{item.qty}</p>
                </div>
                <span className="checkout-summary__amount">
                  Rs.{(item.price * item.qty).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
          <div className="checkout-summary__divider" />
          {[
            ["Subtotal", `Rs.${total.toLocaleString()}`],
            ["Shipping", shipping === 0 ? "Free" : `Rs.${shipping}`],
          ].map(([label, value]) => (
            <div key={label} className="checkout-summary__row">
              <span style={{ color: "#6b7280" }}>{label}</span>
              <span
                style={{
                  color:
                    label === "Shipping" && shipping === 0
                      ? "#10b981"
                      : "#d1d5db",
                  fontWeight: 600,
                }}
              >
                {value}
              </span>
            </div>
          ))}
          <div className="checkout-summary__divider" />
          <div className="checkout-summary__total">
            <span className="checkout-summary__total-label">Total</span>
            <span className="checkout-summary__total-value">
              Rs.{grand.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
