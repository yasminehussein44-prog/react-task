import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div>
          <h3>🛍️ متجري الإلكتروني</h3>
          <p>تسوق أحدث المنتجات بسهولة وسرعة مع تجربة تفاعلية متكاملة.</p>
        </div>

        <div className="footer-links">
          <Link to="/">الرئيسية</Link>
          <Link to="/cart">سلة التسوق</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 متجري الإلكتروني — جميع الحقوق محفوظة</p>
      </div>
    </footer>
  );
}