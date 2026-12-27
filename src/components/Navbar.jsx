import { Link, NavLink } from "react-router-dom";
import { FaFilm } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar-custom">
      <Link to="/" className="logo">
        <FaFilm />
        <span>Movie<span className="accent">Explorer</span></span>
      </Link>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/movies">Movies</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
