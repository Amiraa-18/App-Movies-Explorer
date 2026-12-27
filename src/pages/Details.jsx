import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getMovieDetails,
  getMovieVideos,
} from "../services/movieService";

import Loading from "../components/Loading";

function Details() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError("");

      try {
        const [movieResponse, videosResponse] = await Promise.all([
          getMovieDetails(id),
          getMovieVideos(id),
        ]);

        setMovie(movieResponse.data);

        const videos = videosResponse.data.results;

        const officialTrailer = videos.find(
          (video) =>
            video.site === "YouTube" &&
            video.type === "Trailer" &&
            video.official === true
        );

        const anyTrailer = videos.find(
          (video) =>
            video.site === "YouTube" &&
            video.type === "Trailer"
        );

        setTrailer(officialTrailer || anyTrailer || null);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les détails du film.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <p className="error-message">{error}</p>;
  if (!movie) return null;

  return (
    <section className="details-page">
      <div className="details-image">
        {movie.poster_path && (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
        )}
      </div>

      <div className="details-content">
        <span className="section-label">MOVIE DETAILS</span>

        <h1>{movie.title}</h1>

        <div className="details-rating">
          ⭐ {movie.vote_average?.toFixed(1) || "N/A"} / 10
        </div>

        <p>{movie.overview || "No description available."}</p>

        <div className="details-data">
          <p>
            <strong>Release date:</strong>{" "}
            {movie.release_date || "N/A"}
          </p>

          <p>
            <strong>Runtime:</strong>{" "}
            {movie.runtime || "N/A"} minutes
          </p>

          <p>
            <strong>Genres:</strong>{" "}
            {movie.genres?.map((genre) => genre.name).join(", ") || "N/A"}
          </p>
        </div>

        {trailer ? (
          <a
            href={`https://www.youtube.com/watch?v=${trailer.key}`}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-btn trailer-btn"
          >
            ▶ Watch Trailer
          </a>
        ) : (
          <p className="no-trailer">
            No trailer available for this movie.
          </p>
        )}
      </div>
    </section>
  );
}

export default Details;