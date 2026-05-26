import "@/styles/globals.css";
import { CartProvider } from "@/contexts/CartContext";
import Header from "@/components/Header";

export default function App({ Component, pageProps }) {
  return (
    <CartProvider>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button { cursor: pointer; }
        button:hover { opacity: 0.88; }
        input::placeholder { color: #4b5563; }
        select option { background: #111118; color: #f9fafb; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #374151; border-radius: 2px; }
      `}</style>
      <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#08080c", minHeight: "100dvh", color: "#f9fafb" }}>
        <Header />
        <Component {...pageProps} />
      </div>
    </CartProvider>
  );
}
