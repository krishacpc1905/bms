import mongoose from "mongoose";
import { IMovie } from "./movie.interface";

const movieSchema = new mongoose.Schema<IMovie>({
title: { type: String, required: true },
description: { type: String, required: true },
duration: { type: Number, required: true },
genre: { type: [String], required: true },
releaseDate: { type: Date, required: true },
languages: { type: [String], required: true },
certification: { type: String, required: true },
posterUrl: { type: String, required: true },
votes: { type: Number, required: true, default: 0 },
rating: { type: Number, required: true, default: 0 },
format:{type:[String], default:["2D"]},      
},{timestamps: true});

const MovieModel = mongoose.model<IMovie>("Movie", movieSchema);

export default MovieModel;


