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
    <div style={{ background: "#050507", minHeight: "100vh", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <HeroBanner setCategory={setActiveCategory} />

      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "0 16px" }}>
        {/* Stats bar */}
        <div style={{
          display: "flex", margin: "-30px 0 32px", background: "rgba(20, 20, 30, 0.7)",
          backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderRadius: 16,
          border: "1px solid rgba(255,255,255,0.08)", overflowX: "auto", position: "relative", zIndex: 10,
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)", scrollbarWidth: "none"
        }}>
          {[
            ["32+", "Premium Products"], ["8", "Unique Categories"],
            ["Free Shipping", "Above Rs.2,000"], ["Easy Returns", "14-Day Policy"]
          ].map(([v, l], i) => (
            <div key={i} style={{ flex: "1 0 200px", padding: "24px 20px", textAlign: "center", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
              <div style={{ color: "#c4b5fd", fontWeight: 800, fontSize: 22, fontFamily: "'Syne', sans-serif", letterSpacing: "-0.5px" }}>{v}</div>
              <div style={{ color: "#9ca3af", fontSize: 13, marginTop: 6, fontWeight: 500, letterSpacing: "0.5px", textTransform: "uppercase" }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 32 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, fontFamily: "'Syne', sans-serif", margin: 0 }}>
              {activeCategory === "All" ? "All Collection" : `${activeCategory} Collection`}
            </h2>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", flex: "1 1 300px", justifyContent: "flex-end" }}>
              <div style={{ position: "relative", flex: "1 1 200px", maxWidth: 300 }}>
                <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 14, opacity: 0.5 }}>🔍</span>
                <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} style={{
                  width: "100%", boxSizing: "border-box", padding: "10px 16px 10px 40px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)",
                  background: "rgba(255,255,255,0.03)", fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#fff", outline: "none", transition: "border 0.2s"
                }} />
              </div>
              <select value={sort} onChange={e => setSort(e.target.value)} style={{
                padding: "10px 16px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", flex: "1 1 140px", maxWidth: 200,
                background: "rgba(255,255,255,0.03)", fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#fff", outline: "none", cursor: "pointer"
              }}>
                <option value="default" style={{background:"#111118"}}>Sort: Default</option>
                <option value="low" style={{background:"#111118"}}>Price: Low to High</option>
                <option value="high" style={{background:"#111118"}}>Price: High to Low</option>
                <option value="rating" style={{background:"#111118"}}>Top Rated</option>
              </select>
            </div>
          </div>
        </div>
        {/* Grid */}
        <div style={{ paddingBottom: 64 }}>
          {filtered.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 250px), 1fr))", gap: 24 }}>
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "100px 20px", background: "rgba(255,255,255,0.02)", borderRadius: 24, border: "1px dashed rgba(255,255,255,0.05)" }}>
              <div style={{ fontSize: 48, opacity: 0.5, marginBottom: 16 }}>🛸</div>
              <h3 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 8px" }}>No products found</h3>
              <p style={{ color: "#9ca3af", fontSize: 15, margin: 0 }}>Try adjusting your search or filter to find what you&apos;re looking for.</p>
              <button onClick={() => { setSearch(''); setActiveCategory('All'); }} style={{
                marginTop: 24, padding: "10px 24px", borderRadius: 12, border: "none", background: "#fff", color: "#000", fontWeight: 700, cursor: "pointer"
              }}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}