import mongoose from "mongoose";

//TAKE KEY FROM CONFIG.TS
import {config} from "./config";


//connect to the database
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.DatabaseURL as string);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {// Handle the error appropriately 
    console.error(`Error: ${(error as Error).message}`);
    process.exit(1);
  }
};

export default connectDB;