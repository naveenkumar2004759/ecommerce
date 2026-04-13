import { useState, useMemo } from "react";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, CATEGORIES } from "@/data/products";

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    let result = PRODUCTS.filter(p =>
      (activeCategory === "All" || p.category === activeCategory) &&
      p.name.toLowerCase().includes(query)
    );
    
    if (sort === "low") result.sort((a, b) => a.price - b.price);
    else if (sort === "high") result.sort((a, b) => b.price - a.price);
    else if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    
    return result;
  }, [activeCategory, search, sort]);

  return (
    <div style={{ background: "#08080c", minHeight: "100vh" }}>
      <HeroBanner setCategory={setActiveCategory} />

      {/* Stats bar */}
      <div style={{ display: "flex", margin: "20px 24px 0", background: "#111118", borderRadius: 12, border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden" }}>
        {[["32+", "Products"], ["8", "Categories"], ["Free Shipping", "above Rs.2,000"], ["Easy", "Returns"]].map(([v, l], i) => (
          <div key={i} style={{ flex: 1, padding: "14px 20px", textAlign: "center", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.07)" : "none" }}>
            <div style={{ color: "#a78bfa", fontWeight: 900, fontSize: 18, fontFamily: "'Syne', sans-serif" }}>{v}</div>
            <div style={{ color: "#6b7280", fontSize: 11, marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ padding: "20px 24px 0" }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", flex: 1 }}>
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                padding: "7px 18px", borderRadius: 24, border: "1px solid",
                borderColor: activeCategory === cat ? "#7c3aed" : "rgba(255,255,255,0.1)",
                background: activeCategory === cat ? "linear-gradient(135deg,#7c3aed,#a78bfa)" : "rgba(255,255,255,0.04)",
                color: activeCategory === cat ? "#fff" : "#9ca3af",
                cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 12,
                transition: "all 0.18s",
              }}>{cat}</button>
            ))}
          </div>
          <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} style={{
            padding: "8px 16px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.05)", fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, color: "#f9fafb", outline: "none", width: 180,
          }} />
          <select value={sort} onChange={e => setSort(e.target.value)} style={{
            padding: "8px 14px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)",
            background: "#111118", fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, color: "#9ca3af", outline: "none", cursor: "pointer",
          }}>
            <option value="default">Sort: Default</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
        <p style={{ color: "#4b5563", fontSize: 12, margin: "12px 0 0" }}>{filtered.length} products</p>
      </div>

      {/* Grid */}
      <div style={{ padding: "16px 24px 48px" }}>
        {filtered.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#4b5563" }}>
            <div style={{ fontSize: 56 }}>🔍</div>
            <p style={{ marginTop: 12 }}>No products found for "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
}