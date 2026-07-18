import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import CartItem from "../CartItem/CartItem";
import "./Cart.css";

const Cart = () => {
  const { items, removeItem, clearCart, getTotalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>Tu carrito está vacío.</p>
        <Link to="/" className="btn">
          Ver catálogo
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="page-title">Mi carrito</h1>
      <p className="page-subtitle">Revisá tus productos antes de confirmar la compra.</p>

      <div className="cart-list">
        {items.map((item) => (
          <CartItem key={item.id} item={item} onRemove={removeItem} />
        ))}
      </div>

      <div className="cart-summary">
        <button type="button" className="btn btn-outline" onClick={clearCart}>
          Vaciar carrito
        </button>
        <div className="cart-summary-total">
          <span>Total</span>
          <strong>${getTotalPrice().toLocaleString("es-AR")}</strong>
        </div>
        <Link to="/checkout" className="btn">
          Finalizar compra
        </Link>
      </div>
    </>
  );
};

export default Cart;
