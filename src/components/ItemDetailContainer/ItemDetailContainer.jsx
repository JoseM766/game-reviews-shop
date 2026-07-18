import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "../ItemDetail/ItemDetail";
import Loader from "../Loader/Loader";
import { getGameById } from "../../services/gamesService";

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getGameById(id)
      .then((data) => setGame(data))
      .catch(() => setError("No se encontró el producto solicitado."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="empty-state">
        <p>{error}</p>
      </div>
    );
  }

  return <ItemDetail game={game} />;
};

export default ItemDetailContainer;
