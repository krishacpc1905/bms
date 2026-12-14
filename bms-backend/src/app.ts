import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
//allows frontend to run at http://localhost:5173 and access the backend server running at http://localhost:9000  
app.use(
  cors({
    credentials: true,
    origin: ["http://localhost:5173"],
  })
);
app.use(cookieParser());
// Parse incoming JSON requests into JavaScript objects
app.use(express.json());


//routes
import routes from "./routes/index";
app.use("/api/v1", routes);


// Global error handler (MUST be after all routes)
//when soewone requests a route  to backend, it respond s with a json message "Welcome to BookMyScreen API"
app.get("/", (_req, res) => {
  res.json({
    message: "Welcome to BookMyScreen API",
  });
});

export default app;
//this allows server.ts to import the app and start the server
