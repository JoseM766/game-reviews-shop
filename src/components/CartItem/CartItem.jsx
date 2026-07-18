import "./CartItem.css";

const CartItem = ({ item, onRemove }) => {
  const { id, title, price, cover, quantity } = item;
  const subtotal = price * quantity;

  return (
    <div className="cart-item">
      <img src={cover} alt={title} className="cart-item-cover" />
      <div className="cart-item-info">
        <h4>{title}</h4>
        <p>
          {quantity} x ${price.toLocaleString("es-AR")}
        </p>
      </div>
      <p className="cart-item-subtotal">${subtotal.toLocaleString("es-AR")}</p>
      <button
        type="button"
        className="cart-item-remove"
        onClick={() => onRemove(id)}
        aria-label={`Quitar ${title} del carrito`}
      >
        ✕
      </button>
    </div>
  );
};

export default CartItem;
