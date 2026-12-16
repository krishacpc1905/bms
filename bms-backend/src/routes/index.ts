import express from "express";
import movieRouter from "../modules/movie/movie.route";
import theatreRouter from "../modules/theatre/theatre.route";

const router=express.Router();
router.use("/movies", movieRouter);
router.use("/theatres", theatreRouter);

export default router;