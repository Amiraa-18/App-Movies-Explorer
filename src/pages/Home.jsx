import { useEffect, useState } from "react";
import {
  getPopularMovies,
  getTrendingMovies,
} from "../services/movieService";

import MovieCard from "../components/MovieCard";
import Loading from "../components/Loading";

function Home() {
  const [popular, setPopular] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const [popularResponse, trendingResponse] =
          await Promise.all([
            getPopularMovies(),
            getTrendingMovies(),
          ]);

        setPopular(popularResponse.data.results);
        setTrending(trendingResponse.data.results);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les films.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) return <Loading />;

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  const hero = trending[0];

  return (
    <main>
      {hero && (
        <section
          className="hero"
          style={{
            backgroundImage: hero.backdrop_path
              ? `linear-gradient(90deg, #0b0b14 10%, transparent), url(https://image.tmdb.org/t/p/original${hero.backdrop_path})`
              : "none",
          }}
        >
          <div className="hero-content">
            <span className="hero-label">TRENDING THIS WEEK</span>

            <h1>{hero.title}</h1>

            <p>
              {hero.overview
                ? hero.overview.substring(0, 180) + "..."
                : "Discover this movie."}
            </p>

            <a href={`/details/${hero.id}`} className="primary-btn">
              Explore Movie
            </a>
          </div>
        </section>
      )}

      <section className="section-container">
        <div className="section-heading">
          <div>
            <span className="section-label">DISCOVER</span>
            <h2>Trending Movies</h2>
          </div>
        </div>

        <div className="movies-grid">
          {trending.slice(0, 8).map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <section className="section-container">
        <div className="section-heading">
          <div>
            <span className="section-label">POPULAR</span>
            <h2>Popular Movies</h2>
          </div>
        </div>

        <div className="movies-grid">
          {popular.slice(0, 8).map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
