import { useEffect, useState } from "react";
import {
  getPopularMovies,
  searchMovies,
} from "../services/movieService";

import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import Loading from "../components/Loading";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await getPopularMovies();
        setMovies(response.data.results);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les films.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setLoading(true);
      setError("");

      try {
        const response = await getPopularMovies();
        setMovies(response.data.results);
      } catch (err) {
        setError("Erreur de chargement.");
      } finally {
        setLoading(false);
      }

      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await searchMovies(query);
      setMovies(response.data.results);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la recherche.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-container page-section">
      <span className="section-label">EXPLORE</span>
      <h1>All Movies</h1>

      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={handleSearch}
      />

      {loading ? (
        <Loading />
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : movies.length === 0 ? (
        <p className="empty-message">No movies found.</p>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Movies;
