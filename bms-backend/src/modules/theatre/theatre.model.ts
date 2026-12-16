import mongoose from "mongoose";
import { Itheatre } from "./theatre.interface";
 const  theatreSchema= new mongoose.Schema<Itheatre>({
_id: {type: String,required:true},
  name: {type: String,required:true},
  location:  {type: String,required:true},
  logo: {type: String,required:true},
  city: {type: String,required:true},
  state: {type: String,required:true},
 },{ timestamps:true});

 export const Theatre=mongoose.model<Itheatre>("Theatre",theatreSchema);