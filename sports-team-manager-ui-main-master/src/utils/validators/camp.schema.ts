import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const CampFormSchema = z.object({
  teamId: z.string().min(1, { message: messages.teamIsRequired }),
  name: z.string().optional().nullable(),
  arabicName: z.string().optional().nullable(),
  location: z.string().min(1, { message: messages.locationIsRequired }),
  description: z.string().optional().nullable(),
  startDate: z.date({
    required_error: messages.startDateIsRequired,
  }),
  endDate: z.date({
    required_error: messages.endDateIsRequired,
  }),
  documents: z.any().optional(),
});

// generate form types from zod validation schema
export type CampFormInput = z.infer<typeof CampFormSchema>;
