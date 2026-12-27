function About() {
  return (
    <section className="about-page">
      <span className="section-label">ABOUT THE PROJECT</span>

      <h1>Discover the world of cinema</h1>

      <p>
        Movie Explorer is a movie discovery application built with React.
        It allows users to explore popular and trending movies, search for
        films, view movie details and save their favorite movies.
      </p>

      <div className="about-features">
        <div>
          <h3>Explore</h3>
          <p>Discover popular and trending movies.</p>
        </div>

        <div>
          <h3>Search</h3>
          <p>Find movies using the TMDB API.</p>
        </div>

        <div>
          <h3>Favorites</h3>
          <p>Save your favorite movies with Redux Toolkit.</p>
        </div>
      </div>

      <p className="about-credit">
        Movie data provided by TMDB.
      </p>
    </section>
  );
}

export default About;
