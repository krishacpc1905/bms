import { useEffect, useRef, useState } from "react";
import { FiArrowDown, FiArrowUpRight, FiX } from "react-icons/fi";
import { discoverySections } from "../utils/discovery";
import "./css/discovery.css";

function Discovery({ category }) {
  const section = discoverySections[category];
  const [filter, setFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const dialog = useRef(null);
  const filters = ["All", ...new Set(section.items.map((item) => item.category))];
  const visibleItems = filter === "All"
    ? section.items
    : section.items.filter((item) => item.category === filter);

  useEffect(() => {
    if (selectedItem) {
      dialog.current.showModal();
    }
  }, [selectedItem]);

  return (
    <div className={`discovery discovery--${category}`}>
      <header className="discovery__hero">
        <div className="discovery__feature">
          {section.hero ? (
            <img className="discovery__backdrop" src={section.hero} alt="" fetchPriority="high" />
          ) : (
            <div className="discovery__poster-stack" aria-hidden="true">
              {section.items.slice(0, 3).map((item) => (
                <img key={item.title} src={item.image} alt="" />
              ))}
            </div>
          )}
          <div className="discovery__intro">
            <h1>{section.title}</h1>
            <p>{section.intro}</p>
            <a className="discovery__jump" href={`#${category}-listings`}>
              {section.action}
              <FiArrowDown aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <section
        className="discovery__content"
        id={`${category}-listings`}
        aria-labelledby={`${category}-heading`}
        tabIndex={-1}
      >
        <div className="discovery__list-heading">
          <div>
            <h2 id={`${category}-heading`}>{section.heading}</h2>
            <p>{section.catalogLabel}</p>
          </div>
          <p role="status">{visibleItems.length} {visibleItems.length === 1 ? "result" : "results"}</p>
        </div>

        <div className="discovery__filters" role="group" aria-label={`Filter ${section.title.toLowerCase()}`}>
          {filters.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <ul className="discovery__grid">
          {visibleItems.map((item) => (
            <li key={item.title}>
              <button
                className="discovery__card"
                type="button"
                onClick={() => setSelectedItem(item)}
                aria-haspopup="dialog"
                aria-label={`View details for ${item.title}`}
              >
                <img src={item.image} alt="" loading="lazy" />
                <span className="discovery__card-info">
                  <span className="discovery__card-category">{item.category}</span>
                  <span className="discovery__card-title">{item.title}</span>
                  <span className="discovery__card-meta">{item.meta}</span>
                  <FiArrowUpRight className="discovery__card-arrow" aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <dialog
        ref={dialog}
        className="discovery__dialog"
        aria-labelledby="discovery-detail-title"
        onClose={() => setSelectedItem(null)}
      >
        {selectedItem && (
          <>
            <img src={selectedItem.image} alt="" />
            <div className="discovery__dialog-content">
              <p className="discovery__card-category">{selectedItem.category}</p>
              <h2 id="discovery-detail-title">{selectedItem.title}</h2>
              <p className="discovery__card-meta">{selectedItem.meta}</p>
              <p>{selectedItem.description}</p>
            </div>
          </>
        )}
        <form method="dialog">
          <button type="submit" aria-label="Close details">
            <FiX aria-hidden="true" />
          </button>
        </form>
      </dialog>
    </div>
  );
}

export default Discovery;
