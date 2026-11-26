import { useParams, Link } from "react-router-dom";
import { products } from "../data/Products";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div style={{ padding: "2rem" }}>
        <h2>المنتج غير موجود</h2>
        <Link to="/">العودة للصفحة الرئيسية</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <Link to="/">← العودة للمنتجات</Link>
      <div style={{ marginTop: "1rem" }}>
        <img src={product.image} alt={product.name} width="250" />
        <h2>{product.name}</h2>
        <p><strong>التصنيف:</strong> {product.category}</p>
        <p><strong>السعر:</strong> {product.price} ج.م</p>
        <p>{product.description}</p>
        <button onClick={() => addToCart(product)}>إضافة للسلة</button>
      </div>
    </div>
  );
}