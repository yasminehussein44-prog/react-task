import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, onAdd }) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product);
    if (onAdd) onAdd(product.name);
  };

  return (
    <div
      className="product-card"
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ overflow: "hidden", borderRadius: "10px", marginBottom: "0.8rem" }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "160px",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />
      </div>
      <div>
        <h3 style={{ fontSize: "1.05rem", marginBottom: "0.4rem" }}>{product.name}</h3>
        <p style={{ color: "#34d399", fontWeight: "bold", marginBottom: "0.8rem" }}>
          {product.price} ج.م
        </p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <button onClick={handleAdd}>إضافة للسلة 🛒</button>
        <Link
          to={`/product/${product.id}`}
          style={{ textAlign: "center", fontSize: "0.9rem", color: "#94a3b8" }}
        >
          عرض التفاصيل ←
        </Link>
      </div>
    </div>
  );
}