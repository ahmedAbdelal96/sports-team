import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const FitnessScheduleFormSchema = z.object({
  name: z.string().min(1, { message: messages.nameIsRequired }),
  description: z.string().min(1, { message: messages.descriptionIsRequired }),
  teamId: z.string().min(1, { message: messages.teamIsRequired }),
  userId: z.string().min(1, { message: messages.userIsRequired }),
  startDate: z.date({
    required_error: messages.startDateIsRequired,
  }),
  endDate: z.date({
    required_error: messages.endDateIsRequired,
  }),
  weekDays: z.any().optional(),
  documents: z.any().optional(),
});

// generate form types from zod validation schema
export type FitnessScheduleFormInput = z.infer<
  typeof FitnessScheduleFormSchema
>;
