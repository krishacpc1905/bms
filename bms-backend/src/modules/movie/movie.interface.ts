

export interface IMovie {
  _id?: string;
  title: string;
  description: string;
  duration: number; // in minutes   
  genre: string[];
  releaseDate: Date;
  languages: string[];
  certification: string;
  posterUrl: string;
  votes: number;
  rating: number;
  format?: string[];
 
}