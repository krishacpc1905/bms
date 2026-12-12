import React from "react";
import BannerSlide from "../components/shared/BannerSlide";
import Filter from "../components/movies/Filter";
import Languages from "../components/movies/Languages";
import MovieList from "../components/movies/Movies";
import "./css/movies.css";

const Movies = () => {
  return (
    <div className="movies-page">
      <h1 className="movies-page__heading">Browse Movies</h1>

      <BannerSlide />

      <div className="movies-page__content">
        <aside className="movies-page__sidebar" aria-label="Movie filters">
          <Filter />
        </aside>

        <main className="movies-page__main">
          <Languages />
          <MovieList />
        </main>
      </div>
    </div>
  );
};

export default Movies;
