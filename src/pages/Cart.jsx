import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotal, clearCart } = useCart();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleBuy = (e) => {
    e.preventDefault();
    if (!name.trim() || !address.trim()) return;
    if (clearCart) clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
        <h2>تمت عملية الشراء بنجاح!</h2>
        <p>شكراً لك يا {name}، سيتم إرسال طلبك إلى: {address}.</p>
        <Link to="/">العودة للصفحة الرئيسية</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
        <h2>سلة التسوق فارغة</h2>
        <Link to="/">العودة لتصفح المنتجات</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem", maxWidth: "700px", margin: "0 auto" }}>
      <h2>سلة التسوق</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            padding: "1rem",
            marginBottom: "1rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            backgroundColor: "#ffffff",
          }}
        >
          <div>
            <h3>{item.name}</h3>
            <p>السعر: {item.price} ج.م</p>
            <p>الإجمالي الفرعي: {item.price * item.quantity} ج.م</p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <button onClick={() => updateQuantity(item.id, -1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, 1)}>+</button>
            <button onClick={() => removeFromCart(item.id)}>حذف</button>
          </div>
        </div>
      ))}

      <h3 style={{ marginBottom: "1.5rem" }}>الإجمالي الكلي: {getTotal()} ج.م</h3>

      <form
        onSubmit={handleBuy}
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #d1d5db",
          borderRadius: "8px",
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
        }}
      >
        <h3>بيانات الشراء</h3>
        <input
          type="text"
          placeholder="الاسم الكامل"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: "0.6rem" }}
        />
        <input
          type="text"
          placeholder="عنوان التوصيل"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
          style={{ padding: "0.6rem" }}
        />
        <button type="submit">شراء الآن</button>
      </form>
    </div>
  );
}