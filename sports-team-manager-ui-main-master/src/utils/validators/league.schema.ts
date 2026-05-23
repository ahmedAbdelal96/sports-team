import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const LeagueFormSchema = z.object({
  name: z.string().optional().nullable(),
  arabicName: z.string().optional().nullable(),
  teamId: z.string().min(1, { message: messages.teamIsRequired }),
  startDate: z.date({
    required_error: messages.startDateIsRequired,
  }),
  endDate: z.date({
    required_error: messages.endDateIsRequired,
  }),
  location: z.string().optional().nullable(),
});

// generate form types from zod validation schema
export type LeagueFormInput = z.infer<typeof LeagueFormSchema>;
