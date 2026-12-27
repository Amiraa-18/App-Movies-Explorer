import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import {addFavorite,removeFavorite,} from "../features/favorites/favoritesSlice";

function MovieCard({ movie }) {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites.favorites
  );

  const isFavorite = favorites.some(
    (item) => item.id === movie.id
  );

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const handleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(movie.id));
    } else {
      dispatch(addFavorite(movie));
    }
  };

  return (
    <div className="movie-card">

      <div className="movie-image">

        <button
          className="favorite-btn"
          onClick={handleFavorite}
          aria-label="Toggle favorite"
        >
          {isFavorite ? <FaHeart /> : <FaRegHeart />}
        </button>

        <Link to={`/details/${movie.id}`}>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={movie.title}
            />
          ) : (
            <div className="no-image">
              No image
            </div>
          )}
        </Link>

      </div>

      <div className="movie-info">

        <Link to={`/details/${movie.id}`}>
          <h3>{movie.title}</h3>
        </Link>

        <div className="movie-rating">
          <FaStar />

          <span>
            {movie.vote_average
              ? movie.vote_average.toFixed(1)
              : "N/A"}
          </span>
        </div>

        <p>
          {movie.release_date
            ? movie.release_date.substring(0, 4)
            : "Unknown"}
        </p>

      </div>

    </div>
  );
}

export default MovieCard;
