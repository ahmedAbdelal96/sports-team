import { z } from "zod";

// form zod validation schema
export const HallFormSchema = z.object({
  name: z.string().min(1, { message: "hall-name-required" }),
  location: z.string().min(1, { message: "hall-location-required" }),
  clubId: z.string().min(1, { message: "hall-club-required" }),
  images: z.any().optional(),
});

// generate form types from zod validation schema
export type HallFormInput = z.infer<typeof HallFormSchema>;
