import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import ItemCount from "../ItemCount/ItemCount";
import { getScoreClass } from "../../utils/scoreColor";
import "./ItemDetail.css";

const ItemDetail = ({ game }) => {
  const { id, title, cover, genre, platform, price, rating, stock, review } =
    game;
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (quantity) => {
    addItem({ id, title, price, cover }, quantity);
    setAdded(true);
  };

  return (
    <div className="item-detail">
      <div className="item-detail-cover-wrapper">
        <img src={cover} alt={title} className="item-detail-cover" />
        <span className={`score-badge score-badge-lg ${getScoreClass(rating)}`}>
          {rating.toFixed(1)}
        </span>
      </div>

      <div className="item-detail-info">
        <h1>{title}</h1>
        <p className="item-detail-meta">
          {genre} · {platform}
        </p>
        <p className="item-detail-review">{review}</p>
        <p className="item-detail-price">${price.toLocaleString("es-AR")}</p>

        {stock === 0 && <p className="item-stock-out">Sin stock disponible</p>}

        {!added && stock > 0 && (
          <ItemCount stock={stock} onAdd={handleAdd} />
        )}

        {added && (
          <div className="item-detail-added">
            <p>✅ Se agregó {title} al carrito.</p>
            <div className="item-detail-added-actions">
              <Link to="/" className="btn btn-outline">
                Seguir comprando
              </Link>
              <Link to="/carrito" className="btn">
                Ir al carrito
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemDetail;