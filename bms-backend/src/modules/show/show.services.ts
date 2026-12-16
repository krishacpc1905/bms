import { Types, type FilterQuery } from "mongoose";
import { generateSeatLayout, groupShowsByTheatreAndMovie } from "../../utils";
import { IShow } from "./show.interface";
import { ShowModel } from "./show.model";

import MovieModel from "../movie/movie.model";
import { Theatre } from "../theatre/theatre.model";

const details = [
  { path: "movie", model: MovieModel },
  { path: "theater", model: Theatre },
];

// 1. Create a show
export const createShow = async (showData: IShow) => {
  const seatLayout = generateSeatLayout();
  const showToCreate = { ...showData, seatLayout };

  return await ShowModel.create(showToCreate);
};

// 2. Get shows by movie, date, and location
export const getShowsByMovieDateLocation = async (
  movieId: string,
  date: string,
  location: string
) => {
  const query: FilterQuery<IShow> = {
    movie: new Types.ObjectId(movieId),
    location: { $regex: new RegExp(location.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") },
  };

  if (date) {
    query.date = date;
  }

  const shows = await ShowModel.find(query)
    .populate<{ theater: InstanceType<typeof Theatre> }>(details)
    .sort({ startTime: 1 });

  const groupedShows = groupShowsByTheatreAndMovie(
    shows.filter((show) => show.movie && show.theater)
  );

  return groupedShows;
};

// 3. Get show by id
export const getShowById = async (showId: string) => {
  return await ShowModel.findById(showId).populate<{ theater: InstanceType<typeof Theatre> }>(details);
};

// 4. Update seat status (e.g., marking seats as booked)
export const updateSeatStatus = async (
  showId: string,
  row: string,
  seatNumber: number,
  status: "AVAILABLE" | "BOOKED" | "BLOCKED"
) => {
  return await ShowModel.findOneAndUpdate(
    { _id: new Types.ObjectId(showId), "seatLayout.row": row },
    {
      $set: {
        "seatLayout.$.seats.$[elem].status": status,
      },
    },
    {
      arrayFilters: [{ "elem.number": seatNumber }],
      new: true,
    }
  );
};