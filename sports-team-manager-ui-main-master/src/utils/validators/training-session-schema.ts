import { z } from "zod";
import { messages } from "@/config/messages";

// form zod validation schema
export const TrainingSessionFormSchema = z.object({
  name: z.string().min(3, { message: messages.nameIsRequired }),
  hallId: z.string().min(1, { message: messages.hallIsRequired }),
  description: z.string().optional(),
  startTime: z.date({
    required_error: messages.startTimeIsRequired,
  }),
  duration: z.number().min(1, { message: messages.durationIsRequired }),
  status: z.string().optional(),
});

// generate form types from zod validation schema
export type TrainingSessionFormInput = z.infer<
  typeof TrainingSessionFormSchema
>;
