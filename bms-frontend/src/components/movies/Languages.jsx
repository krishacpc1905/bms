import { useState } from "react";
import { languages } from "../../utils/constants";
import "./css/languages.css";

const languageOptions = ["All", ...languages];

const Languages = () => {
  const [selectedLanguage, setSelectedLanguage] = useState("All");

  return (
    <section className="language-filter" aria-labelledby="language-filter-label">
      <h2 className="language-filter__label" id="language-filter-label">
        Languages
      </h2>

      <div className="language-filter__list">
        {languageOptions.map((language) => {
          const isActive = language === selectedLanguage;

          return (
            <button
              className={`language-filter__button${
                isActive ? " language-filter__button--active" : ""
              }`}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedLanguage(language)}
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
