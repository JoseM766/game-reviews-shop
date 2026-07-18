import { Link } from "react-router-dom";
import { getScoreClass } from "../../utils/scoreColor";
import "./Item.css";

const Item = ({ game }) => {
  const { id, title, cover, genre, price, rating, stock } = game;

  return (
    <article className="item-card">
      <div className="item-cover-wrapper">
        <img src={cover} alt={title} className="item-cover" />
        <span className={`score-badge ${getScoreClass(rating)}`}>
          {rating.toFixed(1)}
        </span>
      </div>
      <div className="item-body">
        <h3>{title}</h3>
        <p className="item-genre">{genre}</p>
        <p className="item-price">${price.toLocaleString("es-AR")}</p>

        {stock === 0 ? (
          <p className="item-stock-out">Sin stock</p>
        ) : (
          <Link to={`/producto/${id}`} className="btn item-detail-link">
            Ver detalle
          </Link>
        )}
      </div>
    </article>
  );
};

export default Item;