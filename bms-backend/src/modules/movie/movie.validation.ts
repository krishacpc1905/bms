import { title } from "process";
import { z } from "zod";

export const MovieSchema= z.object({
title: z.string().min(1, { message: "Title  is required " }),
description: z.string().min(1, { message: "Description is required" }),
duration: z.number().min(0,{message:"duration is needed"}),
genre: z.array(z.string()).min(1, { message: "Genre is required" }),
releaseDate: z.string({ required_error: "Release date is required" }),
languages: z.array(z.string()).min(1, { message: "At least one language is required" }),
certification: z.string().min(1, { message: "Certification is required" }),
posterUrl: z.string().url({ message: "Invalid poster URL" }),
votes: z.number().min(0, { message: "Votes cannot be negative" }),
rating: z.number().min(0).max(10, { message: "Rating must be between 0 and 10" }),
format: z.array(z.string()).optional()
 
});
export type MovieSchema = z.infer<typeof MovieSchema>;