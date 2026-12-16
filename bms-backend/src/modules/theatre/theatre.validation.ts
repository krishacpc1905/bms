import { z } from "zod";

export const TheatreSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  location: z.string().trim().min(1, "Location is required"),
  logo: z.string().trim().min(1, "Logo is required"),
  city: z.string().trim().min(1, "City is required"),
  state: z.string().trim().min(1, "State is required"),
});



export type TheatreSchema = z.infer<typeof TheatreSchema>;
 