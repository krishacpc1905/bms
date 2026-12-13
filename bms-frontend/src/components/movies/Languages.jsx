import { languages } from "../../utils/constants";
import "./css/languages.css";

const languageOptions = ["All", ...languages];

const Languages = ({ selectedLanguages, onSelect }) => {
  return (
    <section className="language-filter" aria-labelledby="language-filter-label">
      <h2 className="language-filter__label" id="language-filter-label">
        Languages
      </h2>

      <div className="language-filter__list">
        {languageOptions.map((language) => {
          const isActive = language === "All"
            ? selectedLanguages.length === 0
            : selectedLanguages.includes(language);

          return (
            <button
              className={`language-filter__button${
                isActive ? " language-filter__button--active" : ""
              }`}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelect(language)}
              key={language}
            >
              {language}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default Languages;
