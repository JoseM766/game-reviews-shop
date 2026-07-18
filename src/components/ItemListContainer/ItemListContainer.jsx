import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemList from "../ItemList/ItemList";
import Loader from "../Loader/Loader";
import { getGames, getGamesByCategory } from "../../services/gamesService";
import { categories } from "../../data/mockGames";
import "./ItemListContainer.css";

const GAMES_PER_PAGE = 16;

const ItemListContainer = () => {
  const { categoryId } = useParams();
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setCurrentPage(1); // al cambiar de categoría, volvemos a la página 1

    const fetchGames = categoryId ? getGamesByCategory(categoryId) : getGames();

    fetchGames
      .then((data) => setGames(data))
      .catch(() => setError("No se pudo cargar el catálogo. Intentá de nuevo."))
      .finally(() => setLoading(false));
  }, [categoryId]);

  const categoryLabel = categories.find((c) => c.id === categoryId)?.label;

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="empty-state">
        <p>{error}</p>
      </div>
    );
  }

  const totalPages = Math.ceil(games.length / GAMES_PER_PAGE);
  const startIndex = (currentPage - 1) * GAMES_PER_PAGE;
  const gamesInPage = games.slice(startIndex, startIndex + GAMES_PER_PAGE);

  const goToPreviousPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <h1 className="page-title">
        {categoryLabel ? categoryLabel : "Todos los juegos"}
      </h1>
      <p className="page-subtitle">
        Reseñas y compra de videojuegos. {games.length} resultado
        {games.length !== 1 ? "s" : ""}.
      </p>
      <ItemList games={gamesInPage} />

      {totalPages > 1 && (
        <div className="pagination">
          <button
            type="button"
            className="btn btn-outline"
            onClick={goToPreviousPage}
            disabled={currentPage === 1}
          >
            Anterior
          </button>
          <span className="pagination-info">
            Página {currentPage} de {totalPages}
          </span>
          <button
            type="button"
            className="btn btn-outline"
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
          >
            Siguiente
          </button>
        </div>
      )}
    </>
  );
};

export default ItemListContainer;