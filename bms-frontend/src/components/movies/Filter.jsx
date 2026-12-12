import { useState } from "react";
import { languages } from "../../utils/constants";
import "./css/filter.css";

const filterSections = [
  {
    name: "Languages",
    options: languages,
  },
  {
    name: "Genres",
    options: ["Action", "Comedy", "Drama", "Fantasy", "Horror", "Thriller"],
  },
  {
    name: "Format",
    options: ["2D", "3D", "4DX", "IMAX 2D"],
  },
];

const Filter = () => {
  const [selectedFilters, setSelectedFilters] = useState([]);

  const toggleFilter = (section, option) => {
    const filterKey = `${section}:${option}`;

    setSelectedFilters((currentFilters) =>
      currentFilters.includes(filterKey)
        ? currentFilters.filter((item) => item !== filterKey)
        : [...currentFilters, filterKey],
    );
  };

  return (
    <div className="filter-panel">
      <div className="filter-panel__header">
        <h2 className="filter-panel__heading">Filters</h2>
        <button
          className="filter-panel__clear"
          type="button"
          onClick={() => setSelectedFilters([])}
          disabled={selectedFilters.length === 0}
        >
          Clear
        </button>
      </div>

      {filterSections.map((section) => (
        <section className="filter-panel__section" key={section.name}>
          <h3 className="filter-panel__section-title">{section.name}</h3>
          <div className="filter-panel__options">
            {section.options.map((option) => {
              const filterKey = `${section.name}:${option}`;
              const isActive = selectedFilters.includes(filterKey);

              return (
                <button
                  className={`filter-panel__option${
                    isActive ? " filter-panel__option--active" : ""
                  }`}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => toggleFilter(section.name, option)}
                  key={option}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </section>
      ))}

      <button className="filter-panel__cinema-button" type="button">
        Browse by Cinemas
      </button>
    </div>
  );
};

export default Filter;
