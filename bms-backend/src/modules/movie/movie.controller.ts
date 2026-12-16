//to point the movie service
import movieService from "./movie.service";
import { Request,Response ,NextFunction } from "express";

const createMovie = async (req: Request, res: Response ,next: NextFunction) => {
try {
    const movie= await movieService.createMovie(req.body);
    res.status(201).json({
        success: true,
        message: "Movie created successfully",
        data: movie
    });
    }catch (error) {
        next(error);
        }

}
const getAllMovies = async (req: Request, res: Response ,next: NextFunction) => {
    try {
        const movies= await movieService.getAllMovies();
        res.status(200).json({
           movies
        });
        }catch (error) {
            next(error);
            }
}
const getMovieById = async (req: Request, res: Response ,next: NextFunction) => {
    try {
        const movie= await movieService.getMovieById(req.params.id);
        res.status(200).json({movie});
        
        }catch (error) {
            next(error);
            }
}
const getTopRecommendedMovies = async (req: Request, res: Response ,next: NextFunction) => {
    try {
        const movies= await movieService.getTopRecommendedMovies();
        res.status(200).json({
            movies 
        });
        }catch (error) {
            next(error);
            }
}

export default {
    createMovie,
    getAllMovies,
    getMovieById,
    getTopRecommendedMovies
}       
