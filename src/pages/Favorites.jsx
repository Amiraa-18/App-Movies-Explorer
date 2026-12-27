import { useDispatch, useSelector } from "react-redux";
import MovieCard from "../components/MovieCard";
import { clearFavorites } from "../features/favorites/favoritesSlice";

function Favorites() {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites.favorites
  );

  return (
    <section className="section-container page-section">
      <span className="section-label">YOUR COLLECTION</span>
      <h1>My Favorites</h1>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <h2>No favorites yet</h2>
          <p>Start adding movies to your favorite list.</p>
        </div>
      ) : (
        <>
          <div className="favorites-header">
            <p>{favorites.length} saved movies</p>

            <button
              className="clear-btn"
              onClick={() => dispatch(clearFavorites())}
            >
              Clear All
            </button>
          </div>

          <div className="movies-grid">
            {favorites.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default Favorites;
