import mongoose from "mongoose";
import {  Schema } from "mongoose";
import type { IShow } from "./show.interface";

const showSchema = new Schema<IShow>({
  movie: { type: Schema.Types.ObjectId, ref: "Movie", required: true },
  theater: { type: Schema.Types.ObjectId, ref: "Theatre", required: true },
  location: { type: String, required: true },
  format : {
    type: String,
    enum: ["2D", "3D", "IMAX", "PVR PXL"],
    required: true
  },
  audioType: { type: String, default: "Dolby Atmos" },
  startTime: { type: String, required: true },
  date: { type: String, required: true },
  priceMap: { type: Map, of: Number, required: true, default: {} },
  seatLayout: [{
    _id: false,
    row: { type: String, required: true, trim: true },
    type: { type: String },
    price: { type: Number, required: true, min: 0 },
    seats: [{
      _id: false,
      number: { type: Number, required: true, min: 1, validate: Number.isInteger },
      status: {
        type: String,
        required: true,
        enum: ["available", "blocked", "booked", "AVAILABLE", "BLOCKED", "BOOKED"],
        default: "available",
      },
    }],
  }]
}, { timestamps: true });

export const ShowModel = mongoose.model<IShow>("Show", showSchema);
