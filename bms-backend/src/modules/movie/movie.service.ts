import { IMovie } from './movie.interface';
import MovieModel from './movie.model';




//create movie
const createMovie = async (movie: IMovie) => {

return await MovieModel.create(movie);
}
//get all movie
const getAllMovies = async () => {
return await MovieModel.find().sort({ releaseDate: -1 });
}
//get movie by id
const getMovieById = async (id: string) => {
return await MovieModel.findById(id);
}
//get movie by top votes
const getTopRecommendedMovies = async () => {
return await MovieModel.find().sort({ votes: -1 }).limit(10);
}

export default {
    createMovie,
    getAllMovies,
    getMovieById,
    getTopRecommendedMovies
}
