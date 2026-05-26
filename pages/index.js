"use client";

import { useMemo, useState } from "react";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/ProductCard";

import { PRODUCTS } from "@/data/products";


export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    let result = PRODUCTS.filter(
      (product) =>
        (activeCategory === "All" || product.category === activeCategory) &&
        product.name.toLowerCase().includes(query),
    );

    if (sort === "low") result.sort((a, b) => a.price - b.price);
    else if (sort === "high") result.sort((a, b) => b.price - a.price);
    else if (sort === "rating") result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [activeCategory, search, sort]);

  return (
    <div
      className="shop-page"
      style={{
        background: "#050507",
        color: "#fff",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slideUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .shop-stats__item {
          transition: transform 0.3s ease;
        }
        .shop-stats__item:hover {
          transform: translateY(-4px);
        }
      `}} />
      <HeroBanner setCategory={setActiveCategory} />

      <main className="shop-main">
        <div
          className="shop-stats animate-slide-up delay-100"
          style={{
            background: "rgba(20, 20, 30, 0.7)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          }}
        >
          {[
            ["32+", "Premium Products"],
            ["8", "Unique Categories"],
            ["Free Shipping", "Above Rs.2,000"],
            ["Easy Returns", "14-Day Policy"],
          ].map(([value, label], index) => (
            <div
              key={index}
              className={`shop-stats__item${index < 3 ? " shop-stats__item--bordered" : ""}`}
            >
              <div className="shop-stats__value">{value}</div>
              <div className="shop-stats__label">{label}</div>
            </div>
          ))}
        </div>

        <div className="shop-filters animate-slide-up delay-200">
          <div className="shop-filters__header">
            <h2 className="shop-filters__title">
              {activeCategory === "All"
                ? "All Collection"
                : `${activeCategory} Collection`}
            </h2>
            <div className="shop-filters__controls">
              <div className="shop-search">
                <span className="shop-search__icon">{"\u{1F50D}"}</span>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 36px 10px 40px",
                    borderRadius: 12,
                    border: "1px solid rgba(255,255,255,0.1)",
                    background: "rgba(255,255,255,0.03)",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 14,
                    color: "#fff",
                    outline: "none",
                    transition: "border 0.2s",
                  }}
                />
                {search && (
                  <button
                    className="shop-search__clear"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                  >
                    {"\u2715"}
                  </button>
                )}
              </div>
              <select
                className="shop-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                style={{
                  background: "rgba(202, 110, 110, 0.03)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14,
                  color: "#fff",
                  outline: "none",
                }}
              >
                <option value="default" style={{ background: "#111118" }}>
                  Sort: Default
                </option>
                <option value="low" style={{ background: "#111118" }}>
                  Price: Low to High
                </option>
                <option value="high" style={{ background: "#111118" }}>
                  Price: High to Low
                </option>
                <option value="rating" style={{ background: "#111118" }}>
                  Top Rated
                </option>
              </select>
            </div>
          </div>
        </div>

        <div className="shop-results animate-slide-up delay-300">
          {filtered.length > 0 ? (
            <div className="products-grid">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state__icon">{"\u{1F6D2}"}</div>
              <h3 className="empty-state__title">No products found</h3>
              <p className="empty-state__copy">
                Try adjusting your search or filter to find what you&apos;re
                looking for.
              </p>
              <button
                className="empty-state__button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>
      
    </div>
  );
}
