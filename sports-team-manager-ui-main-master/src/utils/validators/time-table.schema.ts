import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const TimeTableFormSchema = z.object({
  teamId: z.string().min(1, { message: messages.teamIsRequired }),
  name: z.string().min(1, { message: messages.nameIsRequired }),
  description: z.string().min(1, { message: messages.descriptionIsRequired }),
  startDate: z.date({
    required_error: messages.startDateIsRequired,
  }),
  documents: z.any().optional(),
});

// generate form types from zod validation schema
export type TimeTableFormInput = z.infer<typeof TimeTableFormSchema>;
