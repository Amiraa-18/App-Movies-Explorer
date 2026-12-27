function Footer() {
  return (
    <footer className="footer">
      <h3>Movie Explorer</h3>

      <p>
        Discover movies, explore details and save your favorites.
      </p>
    <p>
        © {new Date().getFullYear()} Movie Explorer. All rights reserved.
    </p>
    <p>Developed by Amira Ouiddad</p>
      <small>
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </small>
    </footer>
  );
}

export default Footer;
