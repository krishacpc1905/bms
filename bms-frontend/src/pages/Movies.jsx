import { useState } from "react";
import BannerSlide from "../components/shared/BannerSlide";
import Filter from "../components/movies/Filter";
import Languages from "../components/movies/Languages";
import MovieList from "../components/movies/Movies";
import { allMovies } from "../utils/constants";
import "./css/movies.css";

const emptyFilters = { languages: [], genres: [], formats: [] };

const matchesAny = (selected, available) =>
  selected.length === 0 || selected.some((option) => available.includes(option));

const Movies = () => {
  const [filters, setFilters] = useState(emptyFilters);
  const visibleMovies = allMovies.filter((movie) =>
    matchesAny(filters.languages, movie.languages.split(",").map((language) => language.trim())) &&
    matchesAny(filters.genres, movie.genre.split("/").map((genre) => genre.trim())) &&
    matchesAny(filters.formats, movie.formats ?? []),
  );
  const hasFilters = Object.values(filters).some((options) => options.length > 0);

  const toggleFilter = (group, option) => {
    setFilters((current) => ({
      ...current,
      [group]: current[group].includes(option)
        ? current[group].filter((selected) => selected !== option)
        : [...current[group], option],
    }));
  };

  const selectLanguage = (language) => {
    setFilters((current) => ({
      ...current,
      languages: language === "All" ? [] : [language],
    }));
  };

  return (
    <div className="movies-page">
      <h1 className="movies-page__heading">Browse Movies</h1>

      <BannerSlide />

      <div className="movies-page__content">
        <aside className="movies-page__sidebar" aria-label="Movie filters">
          <Filter
            selectedFilters={filters}
            onToggle={toggleFilter}
            onClear={() => setFilters(emptyFilters)}
            hasFilters={hasFilters}
          />
        </aside>

        <main className="movies-page__main">
          <Languages selectedLanguages={filters.languages} onSelect={selectLanguage} />
          <MovieList movies={visibleMovies} />
        </main>
      </div>
    </div>
  );
};

export default Movies;
