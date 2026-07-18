import Item from "../Item/Item";
import "./ItemList.css";

const ItemList = ({ games }) => {
  if (games.length === 0) {
    return (
      <div className="empty-state">
        <p>No hay productos para mostrar en esta categoría.</p>
      </div>
    );
  }

  return (
    <div className="item-list">
      {games.map((game) => (
        <Item key={game.id} game={game} />
      ))}
    </div>
  );
};

export default ItemList;
