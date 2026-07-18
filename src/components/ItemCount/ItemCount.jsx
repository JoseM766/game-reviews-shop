import { useState } from "react";
import "./ItemCount.css";

const ItemCount = ({ stock, initial = 1, onAdd }) => {
  const [count, setCount] = useState(initial);

  const decrement = () => {
    setCount((prev) => Math.max(1, prev - 1));
  };

  const increment = () => {
    setCount((prev) => Math.min(stock, prev + 1));
  };

  const handleAdd = () => {
    if (count < 1 || count > stock) return;
    onAdd(count);
  };

  return (
    <div className="item-count">
      <div className="item-count-selector">
        <button
          type="button"
          onClick={decrement}
          disabled={count <= 1}
          aria-label="Restar unidad"
        >
          -
        </button>
        <span>{count}</span>
        <button
          type="button"
          onClick={increment}
          disabled={count >= stock}
          aria-label="Sumar unidad"
        >
          +
        </button>
      </div>

      <button
        type="button"
        className="btn"
        onClick={handleAdd}
        disabled={stock === 0}
      >
        Agregar al carrito
      </button>

      <p className="item-count-stock">{stock} unidades disponibles</p>
    </div>
  );
};

export default ItemCount;
