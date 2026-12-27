import axios from "axios";
const API = axios.create({
  baseURL: "https://api.themoviedb.org/3",

  headers: {
    accept: "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`,
  },
});

// Popular Movies
export const getPopularMovies = () => {
  return API.get("/movie/popular", {
    params: {
      language: "fr-FR",
      page: 1,
    },
  });
};

// Trending Movies
export const getTrendingMovies = () => {
  return API.get("/trending/movie/week", {
    params: {
      language: "fr-FR",
    },
  });
};

// Search Movies
export const searchMovies = (query) => {
  return API.get("/search/movie", {
    params: {
      query,
      language: "fr-FR",
      page: 1,
    },
  });
};

// Movie Details
export const getMovieDetails = (id) => {
  return API.get(`/movie/${id}`, {
    params: {
      language: "fr-FR",
    },
  });
};

// Get Movie Trailer
export const getMovieVideos = (id) => {
  return API.get(`/movie/${id}/videos`, {
    params: {
      language: "en-US",
    },
  });
};