import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const CampTrainingFormSchema = z.object({
  name: z.string().min(1, { message: messages.nameIsRequired }),
  description: z.string().optional().nullable(),
  campId: z.string().optional(),
  startDate: z.date({
    required_error: messages.startDateIsRequired,
  }),
  duration: z.coerce
    .number()
    .positive()
    .min(1, { message: messages.durationIsRequired }),
});

// generate form types from zod validation schema
export type CampTrainingFormInput = z.infer<typeof CampTrainingFormSchema>;
