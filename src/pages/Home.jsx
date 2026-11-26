import { useState } from "react";
import { products } from "../data/Products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [toast, setToast] = useState("");

  const categories = ["الكل", "إلكترونيات", "إكسسوارات"];

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.includes(search);
    const matchesCategory =
      selectedCategory === "الكل" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const showToast = (productName) => {
    setToast(`تمت إضافة "${productName}" إلى السلة! ✨`);
    setTimeout(() => {
      setToast("");
    }, 2500);
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      {toast && <div className="toast-msg">{toast}</div>}

      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginBottom: "1.5rem",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="🔍 بحث عن منتج..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "0.7rem 1rem",
            width: "100%",
            maxWidth: "320px",
            fontSize: "1rem",
          }}
        />

        <div style={{ display: "flex", gap: "0.5rem" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                backgroundColor:
                  selectedCategory === cat ? "#3b82f6" : "rgba(30, 41, 59, 0.85)",
                color: "#ffffff",
                boxShadow: "none",
                border: "1px solid rgba(148, 163, 184, 0.28)",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={showToast} />
        ))}
      </div>
    </div>
  );
}