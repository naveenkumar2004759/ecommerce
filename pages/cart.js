import Image from "next/image";
import { useCart } from "@/contexts/CartContext";
import { useRouter } from "next/router";

export default function CartPage() {
  const { cart, dispatch, total } = useCart();
  const router = useRouter();
  const shipping = total >= 2000 ? 0 : 149;
  const grand = total + shipping;

  if (cart.length === 0) {
    return (
      <div
        className="cart-empty-state screen-shell screen-shell--center"
        style={{
          background: "#08080c",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontSize: 80, marginBottom: 16 }}>{"\u{1F6D2}"}</div>
        <h2
          style={{
            color: "#fff",
            fontWeight: 800,
            marginBottom: 8,
            fontFamily: "'Syne', sans-serif",
          }}
        >
          Your cart is empty
        </h2>
        <p style={{ color: "#6b7280", marginBottom: 28 }}>
          Looks like you haven&apos;t added anything yet.
        </p>
        <button
          onClick={() => router.push("/")}
          style={{
            background: "linear-gradient(135deg,#7c3aed,#a78bfa)",
            color: "#fff",
            border: "none",
            borderRadius: 10,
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
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-page__inner">
        <h2 className="cart-page__title">
          Shopping Cart{" "}
          <span className="cart-page__count">
            ({cart.reduce((sum, item) => sum + item.qty, 0)} items)
          </span>
        </h2>

        <div className="cart-page__list">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div
                className="cart-item__media"
                style={{
                  background: item.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 34,
                }}
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="68px"
                    className="cart-item__image"
                  />
                ) : (
                  item.emoji
                )}
              </div>
              <div className="cart-item__details">
                <p className="cart-item__name">{item.name}</p>
                <p className="cart-item__meta">
                  Rs.{item.price.toLocaleString()} x {item.qty}
                </p>
              </div>
              <div className="cart-item__controls">
                {["-", "", "+"].map((symbol, index) =>
                  index === 1 ? (
                    <span key="mid" className="cart-item__qty">
                      {item.qty}
                    </span>
                  ) : (
                    <button
                      key={symbol}
                      className="cart-item__stepper"
                      onClick={() =>
                        dispatch({
                          type: index === 0 ? "DEC" : "INC",
                          id: item.id,
                        })
                      }
                    >
                      {symbol}
                    </button>
                  ),
                )}
              </div>
              <span className="cart-item__price">
                Rs.{(item.price * item.qty).toLocaleString()}
              </span>
              <button
                className="cart-item__remove"
                onClick={() => dispatch({ type: "REMOVE", id: item.id })}
              >
                {"\u2715"}
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3 className="cart-summary__title">Order Summary</h3>
          {[
            ["Subtotal", `Rs.${total.toLocaleString()}`],
            ["Shipping", shipping === 0 ? "Free!" : `Rs.${shipping}`],
          ].map(([label, value]) => (
            <div key={label} className="cart-summary__row">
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
          <div className="cart-summary__divider" />
          <div className="cart-summary__total">
            <span className="cart-summary__total-label">Total</span>
            <span className="cart-summary__total-value">
              Rs.{grand.toLocaleString()}
            </span>
          </div>
          {total < 2000 && (
            <p className="cart-summary__shipping-note">
              Add Rs.{(2000 - total).toLocaleString()} more for free shipping!
            </p>
          )}
          <button
            className="cart-summary__button"
            onClick={() => router.push("/checkout")}
          >
            Checkout - Rs.{grand.toLocaleString()} {"\u2192"}
          </button>
        </div>
      </div>
    </div>
  );
}
