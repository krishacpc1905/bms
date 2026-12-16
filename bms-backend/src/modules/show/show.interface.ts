import type { Types } from "mongoose";

export interface IShow {
  _id?: string;
  movie: Types.ObjectId;
  theater: Types.ObjectId;
  location: string;
  format: "2D" | "3D" | "IMAX" | "PVR" | "PVR PXL";
  audioType?: string;
  startTime: string;
  date: string;
  priceMap: Map<string, number>;
  seatLayout?: {
    row: string;
    seats: { number: number; status: "available"|"booked"|"blocked"}[];
   price: number;
    
  }[];
  createdAt?:Date;
  updatedAt?:Date;
}
