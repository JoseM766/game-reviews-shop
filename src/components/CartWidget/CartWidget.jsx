import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./CartWidget.css";

const CartWidget = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <Link to="/carrito" className="cart-widget">
      Carrito
      {totalItems > 0 && <span className="cart-widget-badge">{totalItems}</span>}
    </Link>
  );
};

export default CartWidget;
