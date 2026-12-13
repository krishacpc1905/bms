
import { FaSearch, FaUser } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import mainLogo from "../../assets/bookMyScreen.png";
// Animated indicator displayed while the browser resolves the user's location.
import pinLoader from "../../assets/pin.gif";
import { useLocation } from "../../context/LocationContext.jsx";
import "./css/header.css";

const Header = () => {
  // LocationProvider supplies the detected city and request status.
  const { location, loading, error } = useLocation();

  // Show a useful fallback when a city could not be detected.
  const locationLabel =
    location ?? (error ? "Select location" : "Location unavailable");

  return (
    <header className="site-header">
      <div className="site-header__top">
        <div className="site-header__top-inner">
          <div className="site-header__left">
            <Link className="site-header__logo" to="/" aria-label="BookMyScreen home">
              <img src={mainLogo} alt="BookMyScreen" />
            </Link>

            <div className="site-header__search" role="search">
              <input
                type="search"
                aria-label="Search movies and events"
                placeholder="Search for Movies, Events, Plays, Sports and Activities"
              />
              <FaSearch aria-hidden="true" />
            </div>
          </div>

          <div className="site-header__right">
            {/* Play the pin GIF until location detection has finished. */}
            <button
              className="site-header__location"
              type="button"
              aria-busy={loading}
            >
              {loading ? (
                <img
                  className="site-header__location-loader"
                  src={pinLoader}
                  alt="Fetching location"
                />
              ) : (
                <>
                  {locationLabel} <span aria-hidden="true">▼</span>
                </>
              )}
            </button>

            <Link className="site-header__profile" to="/profile/1">
              <span className="site-header__profile-icon">
                <FaUser aria-hidden="true" />
              </span>
              <span>Hi, Krish Prajapati</span>
            </Link>
          </div>
        </div>
      </div>

      <nav className="site-header__nav" aria-label="Main navigation">
        <div className="site-header__nav-inner">
          <div className="site-header__nav-group">
            <NavLink to="/movies">Movies</NavLink>
            <NavLink to="/stream">Stream</NavLink>
            <NavLink to="/events">Events</NavLink>
            <NavLink to="/plays">Plays</NavLink>
            <NavLink to="/sports">Sports</NavLink>
            <NavLink to="/activities">Activities</NavLink>
          </div>

          <div className="site-header__nav-group site-header__nav-group--secondary">
            <Link to="/list-your-show">ListYourShow</Link>
            <Link to="/corporates">Corporates</Link>
            <Link to="/offers">Offers</Link>
            <Link to="/gift-cards">Gift Cards</Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
