import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { createOrder } from "../../services/ordersService";
import "./CheckoutForm.css";

const initialForm = { name: "", email: "", phone: "" };

const CheckoutForm = () => {
  const { items, getTotalPrice, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [orderId, setOrderId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    try {
      const newOrderId = await createOrder({
        buyer: { ...form },
        items,
        total: getTotalPrice(),
      });
      setOrderId(newOrderId);
      clearCart();
    } catch (err) {
      setError("No se pudo generar la orden. Revisá tu conexión a Firestore e intentá de nuevo.");
    } finally {
      setSending(false);
    }
  };

  if (orderId) {
    return (
      <div className="checkout-success">
        <h1 className="page-title">¡Compra confirmada!</h1>
        <p>
          Tu número de orden es <strong>{orderId}</strong>. Guardalo como
          comprobante.
        </p>
        <Link to="/" className="btn">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>No tenés productos en el carrito para finalizar la compra.</p>
        <Link to="/" className="btn">
          Ver catálogo
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="page-title">Finalizar compra</h1>
      <p className="page-subtitle">
        Total a pagar: ${getTotalPrice().toLocaleString("es-AR")}
      </p>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <label>
          Nombre y apellido
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Teléfono
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
          />
        </label>

        {error && <p className="checkout-error">{error}</p>}

        <button type="submit" className="btn" disabled={sending}>
          {sending ? "Procesando..." : "Confirmar compra"}
        </button>
      </form>
    </>
  );
};

export default CheckoutForm;
