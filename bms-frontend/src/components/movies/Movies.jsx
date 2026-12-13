import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./css/movies.css";

const Movies = ({ movies }) => {
  return (
    <section className="movie-listing" aria-labelledby="movie-listing-heading">
      <div className="movie-listing__header">
        <h2 className="movie-listing__heading" id="movie-listing-heading">
          Movies Now Showing
        </h2>
      </div>

      {movies.length === 0 && <p role="status">No movies match your filters.</p>}

      <div className="movie-listing__grid">
        {movies.map((movie) => (
          <article className="browse-movie-card" key={movie.id}>
            <div className="browse-movie-card__poster-wrapper">
              {movie.promoted && (
                <span className="browse-movie-card__promoted">PROMOTED</span>
              )}

              <Link to={`/movies/${movie.id}`} aria-label={`View ${movie.title} details`}>
                <img
                  className="browse-movie-card__poster"
                  src={movie.img}
                  alt={`${movie.title} poster`}
                  loading="lazy"
                />
              </Link>

              <div className="browse-movie-card__rating">
                <span className="browse-movie-card__rating-value">
                  <FaStar aria-hidden="true" />
                  {movie.rating}/10
                </span>
                <span>{movie.votes} Votes</span>
              </div>
            </div>

            <h3 className="browse-movie-card__title" title={movie.title}>
              {movie.title}
            </h3>
            <p className="browse-movie-card__meta">
              {movie.languages} · {movie.age}
            </p>
            <p className="browse-movie-card__genre">
              {movie.genre.replaceAll("/", ", ")}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Movies;
