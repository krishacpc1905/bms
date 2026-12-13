import { useState } from "react";
import { FaArrowLeft, FaRegShareSquare, FaStar } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import { allMovies, filters, theatres } from "../utils/constants";
import "./css/movieDetails.css";

const getNextDates = (count) =>
  Array.from({ length: count }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);

    return {
      date,
      weekday: date.toLocaleDateString("en-IN", { weekday: "short" }),
      day: date.getDate(),
      month: date.toLocaleDateString("en-IN", { month: "short" }),
    };
  });

const shareMovie = async (movie) => {
  const shareData = {
    title: movie.title,
    url: window.location.href,
  };

  if (!navigator.share) {
    window.location.href = `mailto:?subject=${encodeURIComponent(
      `Watch ${movie.title}`,
    )}&body=${encodeURIComponent(window.location.href)}`;
    return;
  }

  try {
    await navigator.share(shareData);
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return;
    }

    console.error("Unable to share movie details.", error);
  }
};

const MovieDetails = () => {
  const { id } = useParams();
  const movie = allMovies.find((item) => String(item.id) === id);
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const dates = getNextDates(7);

  if (!movie) {
    return (
      <main className="movie-details movie-details--not-found">
        <h1>Movie not found</h1>
        <p>We couldn&apos;t find a movie with that ID.</p>
        <Link className="movie-details__back-link" to="/movies">
          <FaArrowLeft aria-hidden="true" />
          Browse movies
        </Link>
      </main>
    );
  }

  return (
    <main className="movie-details">
      <section
        className="movie-details__hero"
        style={{ "--movie-backdrop": `url("${movie.img}")` }}
        aria-labelledby="movie-details-title"
      >
        <div className="movie-details__hero-inner">
          <img
            className="movie-details__poster"
            src={movie.img}
            alt={`${movie.title} poster`}
          />

          <div className="movie-details__overview">
            <p className="movie-details__eyebrow">Now showing</p>
            <h1 id="movie-details-title">{movie.title}</h1>
            <p className="movie-details__genre">
              {movie.genre.replaceAll("/", " · ")}
            </p>

            <div className="movie-details__rating" aria-label={`Rated ${movie.rating} out of 10`}>
              <FaStar aria-hidden="true" />
              <strong>{movie.rating}/10</strong>
              <span>{movie.votes} Votes</span>
            </div>

            <div className="movie-details__facts">
              <span>{movie.languages}</span>
              <span>{movie.age}</span>
            </div>

            <div className="movie-details__about">
              <h2>About the movie</h2>
              <p>
                {movie.title} is a {movie.genre.replaceAll("/", ", ")} film.
                Choose a theatre and showtime below to book your tickets.
              </p>
            </div>
          </div>

          <button
            className="movie-details__share"
            type="button"
            onClick={() => shareMovie(movie)}
            aria-label={`Share ${movie.title}`}
          >
            <FaRegShareSquare aria-hidden="true" />
            <span>Share</span>
          </button>
        </div>
      </section>

      <section className="movie-details__showtimes" aria-labelledby="showtimes-title">
        <div className="movie-details__showtimes-inner">
          <header className="movie-details__section-heading">
            <div>
              <p className="movie-details__eyebrow">Find your seat</p>
              <h2 id="showtimes-title">Showtimes</h2>
            </div>
            <p className="movie-details__location">Kolkata</p>
          </header>

          <div className="movie-details__filters" aria-label="Available formats and amenities">
            {filters.map((filter) => (
              <span className="movie-details__filter" key={filter}>
                {filter}
              </span>
            ))}
          </div>

          <div className="movie-details__legend" aria-label="Seat availability legend">
            <span><i className="movie-details__legend-dot movie-details__legend-dot--available" />Available</span>
            <span><i className="movie-details__legend-dot movie-details__legend-dot--filling" />Filling fast</span>
            <span><i className="movie-details__legend-dot movie-details__legend-dot--limited" />Almost full</span>
          </div>

          <div className="movie-details__dates" role="group" aria-label="Choose a date">
            {dates.map((item, index) => (
              <button
                className={`movie-details__date${selectedDate === index ? " is-active" : ""}`}
                key={item.date.toISOString()}
                type="button"
                onClick={() => {
                  setSelectedDate(index);
                  setSelectedShowtime(null);
                }}
                aria-pressed={selectedDate === index}
              >
                <span>{item.weekday}</span>
                <strong>{item.day}</strong>
                <span>{item.month}</span>
              </button>
            ))}
          </div>

          <div className="movie-details__theatres">
            {theatres.map((theatre) => (
              <article className="movie-details__theatre" key={theatre.name}>
                <div className="movie-details__theatre-heading">
                  <img src={theatre.img} alt="" />
                  <div>
                    <h3>{theatre.name}</h3>
                    <p>{theatre.cancellation}</p>
                  </div>
                </div>

                <div className="movie-details__sessions">
                  {theatre.timings.map((showtime) => {
                    const selectionId = `${theatre.name}-${showtime.time}`;
                    const selected = selectedShowtime === selectionId;

                    return (
                      <button
                        className={`movie-details__session${showtime.highlight ? " is-filling" : ""}${selected ? " is-selected" : ""}`}
                        key={selectionId}
                        type="button"
                        onClick={() => setSelectedShowtime(selected ? null : selectionId)}
                        aria-pressed={selected}
                      >
                        <strong>{showtime.time}</strong>
                        <span>{showtime.label}</span>
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default MovieDetails;
