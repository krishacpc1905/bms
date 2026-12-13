import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import { allMovies } from "../../utils/constants";
import "./css/recommendedmovies.css";

const sliderSettings = {
  arrows: true,
  autoplay: true,
  autoplaySpeed: 5000,
  infinite: allMovies.length > 5,
  pauseOnHover: true,
  slidesToScroll: 1,
  slidesToShow: 5,
  speed: 500,
  responsive: [
    {
      breakpoint: 1100,
      settings: { slidesToShow: 4 },
    },
    {
      breakpoint: 850,
      settings: { slidesToShow: 3 },
    },
    {
      breakpoint: 600,
      settings: { slidesToShow: 2, arrows: false },
    },
  ],
};

const RecommendedMovies = () => {
  return (
    <section
      className="recommended-movies"
      aria-labelledby="recommended-movies-heading"
    >
      <div className="recommended-movies__header">
        <h2 id="recommended-movies-heading">Recommended Movies</h2>
        <Link to="/movies">See All</Link>
      </div>

      <Slider {...sliderSettings}>
        {allMovies.map((movie) => (
          <div className="recommended-movies__slide" key={movie.id}>
            <article className="movie-card">
              <Link className="movie-card__link" to={`/movies/${movie.id}`}>
                <div className="movie-card__poster-wrapper">
                 

                  <img
                    className="movie-card__poster"
                    src={movie.img}
                    alt={`${movie.title} poster`}
                    loading="lazy"
                  />

                  <div className="movie-card__rating">
                    <span>
                      <FaStar aria-hidden="true" /> {movie.rating}/10
                    </span>
                    <span>{movie.votes} Votes</span>
                  </div>
                </div>

                <h3>{movie.title}</h3>
                <p>{movie.genre.replaceAll("/", ", ")}</p>
              </Link>
            </article>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default RecommendedMovies;
