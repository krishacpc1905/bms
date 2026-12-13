import { languages } from "../../utils/constants";
import "./css/filter.css";

const filterSections = [
  {
    id: "languages",
    name: "Languages",
    options: languages,
  },
  {
    id: "genres",
    name: "Genres",
    options: ["Action", "Comedy", "Drama", "Fantasy", "Horror", "Thriller"],
  },
  {
    id: "formats",
    name: "Format",
    options: ["2D", "3D", "4DX", "IMAX 2D"],
  },
];

const Filter = ({ selectedFilters, onToggle, onClear, hasFilters }) => {
  return (
    <div className="filter-panel">
      <div className="filter-panel__header">
        <h2 className="filter-panel__heading">Filters</h2>
        <button
          className="filter-panel__clear"
          type="button"
          onClick={onClear}
          disabled={!hasFilters}
        >
          Clear
        </button>
      </div>

      {filterSections.map((section) => (
        <section className="filter-panel__section" key={section.id}>
          <h3 className="filter-panel__section-title">{section.name}</h3>
          <div className="filter-panel__options">
            {section.options.map((option) => {
              const isActive = selectedFilters[section.id].includes(option);

              return (
                <button
                  className={`filter-panel__option${
                    isActive ? " filter-panel__option--active" : ""
                  }`}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onToggle(section.id, option)}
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
