import React from "react";
import { events } from "../../utils/constants";
import "./css/liveevents.css";

const LiveEvents = () => {
  return (
    <section className="live-events" aria-labelledby="live-events-heading">
      <div className="live-events__header">
        <h2 className="live-events__heading" id="live-events-heading">
          The Best of Live Events
        </h2>
      </div>

      <div className="live-events__grid">
        {events.map((event) => (
          <article key={event.title} className="live-events__card">
            <div className="live-events__image-wrapper">
              <img
                src={event.img}
                alt={event.title}
                className="live-events__image"
                loading="lazy"
              />
            </div>

            <div className="live-events__info">
              <h3 className="live-events__title">{event.title}</h3>
              <p className="live-events__subtitle">{event.subtitle}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default LiveEvents;
