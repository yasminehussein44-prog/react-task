import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "rgba(15, 23, 42, 0.85)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(148, 163, 184, 0.16)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <Link to="/" style={{ fontSize: "1.3rem", fontWeight: "bold", color: "#f8fafc" }}>
        🛍️ متجري الإلكتروني
      </Link>
      <Link
        to="/cart"
        style={{
          fontWeight: "bold",
          display: "flex",
          alignItems: "center",
          gap: "0.4rem",
          color: "#f8fafc",
        }}
      >
        السلة {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
      </Link>
    </nav>
  );
}