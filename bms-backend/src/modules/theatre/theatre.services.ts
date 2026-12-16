import { Types } from "mongoose";
import type { Itheatre } from "./theatre.interface";
import { Theatre } from "./theatre.model";

type TheatreDetails = Omit<Itheatre, "_id">;

const createTheatre = async (theatre: Itheatre) => {
  return Theatre.create({
    ...theatre,
    _id: theatre._id ?? new Types.ObjectId().toHexString(),
  });
};

const getAllTheatres = async () => {
  return Theatre.find().sort({ name: 1, _id: 1 });
};

const getTheatreById = async (id: string) => {
  return Theatre.findById(id);
};

const getTheatresByCity = async (city: string) => {
  return Theatre.find({ city: { $eq: city.trim() } })
    .collation({ locale: "en", strength: 2 })
    .sort({ name: 1, _id: 1 });
};

const getTheatresByState = async (state: string) => {
  return Theatre.find({ state : { $eq: state.trim() } })
    .collation({ locale: "en", strength: 2 })
    .sort({ name: 1, _id: 1 });
};

const getAllCities = async () => {
  const cities = await Theatre.distinct("city");
  return cities.sort((a, b) => a.localeCompare(b));
};

const updateTheatre = async (id: string, changes: Partial<TheatreDetails>) => {
  const { name, location, logo, city, state } = changes;
  return Theatre.findByIdAndUpdate(
    id,
    { $set: { name, location, logo, city, state } },
    { new: true, runValidators: true }
  );
};

const deleteTheatre = async (id: string) => {
  return Theatre.findByIdAndDelete(id);
};

export default {
  createTheatre,
  getAllTheatres,
  getTheatreById,
  getTheatresByCity,
  getAllCities,
  updateTheatre,
  deleteTheatre,
  getTheatresByState,
};
