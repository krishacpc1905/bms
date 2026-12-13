import activitiesHero from "../assets/discovery/activities.webp";
import eventsHero from "../assets/discovery/events.webp";
import playsHero from "../assets/discovery/plays.webp";
import sportsHero from "../assets/discovery/sports.webp";
import amusement from "../assets/discovery/amusement.webp";
import comedy from "../assets/discovery/comedy.webp";
import cricket from "../assets/discovery/cricket.webp";
import dance from "../assets/discovery/dance.webp";
import drama from "../assets/discovery/drama.webp";
import market from "../assets/discovery/market.webp";
import pottery from "../assets/discovery/pottery.webp";
import running from "../assets/discovery/running.webp";
import stageComedy from "../assets/discovery/stage-comedy.webp";
import { allMovies } from "./constants";

const streamSelection = {
  3: {
    category: "Action",
    description: "Ethan Hunt and his team race to stop a rogue artificial intelligence from gaining control.",
  },
  4: {
    category: "Drama",
    description: "A veteran driver returns to Formula 1 and teams up with a talented rookie at a struggling team.",
  },
  6: {
    category: "Thriller",
    description: "M3GAN returns when a new military android built from her technology goes rogue.",
  },
  7: {
    category: "Comedy",
    description: "A group of passengers on a luxury cruise gets tangled up in a murder mystery.",
  },
  8: {
    category: "Drama",
    description: "A basketball coach takes on a new team and has to rethink how he measures success.",
  },
  9: {
    category: "Action",
    description: "Naruto and his teammates escort a film crew to the Land of Snow, where their assignment takes an unexpected turn.",
  },
};

const streamItems = allMovies
  .filter((movie) => Object.hasOwn(streamSelection, movie.id))
  .map((movie) => ({
    title: movie.title,
    image: movie.img,
    meta: `${movie.languages.split(", ").slice(0, 2).join(", ")} · ${movie.age}`,
    ...streamSelection[movie.id],
  }));

export const discoverySections = {
  stream: {
    title: "Stream",
    intro: "Find a film for your next movie night, from action blockbusters to feel-good comedies.",
    action: "Browse films",
    heading: "Explore films",
    catalogLabel: "Preview catalog",
    items: streamItems,
  },
  events: {
    title: "Events",
    intro: "Find your next night out, from live music and stand-up to food festivals.",
    action: "Browse events",
    heading: "Explore events",
    catalogLabel: "Sample listings",
    hero: eventsHero,
    items: [
      {
        title: "After Hours Live",
        category: "Music",
        meta: "Outdoor concert",
        image: eventsHero,
        description: "An open-air gig with a rotating lineup of indie acts.",
      },
      {
        title: "The Laugh Room",
        category: "Comedy",
        meta: "Stand-up show",
        image: comedy,
        description: "Local comics try out new material in an intimate club setting.",
      },
      {
        title: "The Night Market",
        category: "Food & Drink",
        meta: "Open-air market",
        image: market,
        description: "Spend an evening sampling street food and browsing independent stalls.",
      },
    ],
  },
  plays: {
    title: "Plays",
    intro: "Discover live theatre, from intimate dramas to comedies and dance performances.",
    action: "Browse plays",
    heading: "Explore performances",
    catalogLabel: "Sample listings",
    hero: playsHero,
    items: [
      {
        title: "The Last Letter",
        category: "Drama",
        meta: "Stage play",
        image: drama,
        description: "An unexpected letter brings two estranged siblings back to their childhood home.",
      },
      {
        title: "A Little Mix-Up",
        category: "Comedy",
        meta: "Stage play",
        image: stageComedy,
        description: "Two strangers swap bags at a train station, setting off an evening of mistaken identities.",
      },
      {
        title: "City in Motion",
        category: "Dance",
        meta: "Contemporary performance",
        image: dance,
        description: "A contemporary dance ensemble traces the rhythms of a city from dawn to midnight.",
      },
    ],
  },
  sports: {
    title: "Sports",
    intro: "Find a match to cheer for or a race to run, from local football to community cricket.",
    action: "Browse sports",
    heading: "Explore sports",
    catalogLabel: "Sample listings",
    hero: sportsHero,
    items: [
      {
        title: "Friday Night Football",
        category: "Football",
        meta: "Spectator match",
        image: sportsHero,
        description: "Catch two local clubs facing off under the floodlights.",
      },
      {
        title: "Community Cricket Cup",
        category: "Cricket",
        meta: "Spectator tournament",
        image: cricket,
        description: "Neighbourhood teams compete in a series of short-format cricket matches.",
      },
      {
        title: "City 10K",
        category: "Running",
        meta: "Road race",
        image: running,
        description: "A 10-kilometre community run with a route through city streets and parks.",
      },
    ],
  },
  activities: {
    title: "Activities",
    intro: "Make a day of it with outdoor adventures, family outings and hands-on workshops.",
    action: "Browse activities",
    heading: "Explore activities",
    catalogLabel: "Sample listings",
    hero: activitiesHero,
    items: [
      {
        title: "Lakeside Kayaking",
        category: "Adventure",
        meta: "Guided outdoor activity",
        image: activitiesHero,
        description: "Learn basic paddle strokes before taking a guided trip on calm water.",
      },
      {
        title: "A Day at the Fair",
        category: "Family",
        meta: "Amusement park",
        image: amusement,
        description: "Explore family rides, midway games and a Ferris wheel.",
      },
      {
        title: "Pottery Studio Session",
        category: "Workshops",
        meta: "Hands-on class",
        image: pottery,
        description: "Try wheel throwing with a studio instructor and make a small clay vessel.",
      },
    ],
  },
};
