import { messages } from "@/config/messages";
import { z } from "zod";

export const TrainingSessionFormSchema = z.object({
  teamId: z.string().min(1, { message: messages.teamIsRequired }),
  hallId: z.string().min(1, { message: messages.hallIsRequired }),
  startDate: z.date({ required_error: messages.startDateIsRequired }),
  endDate: z.date({ required_error: messages.endDateIsRequired }),
  name: z.string().optional(),
  description: z.string().optional(),
  status: z.string().min(1, { message: messages.statusIsRequired }),
});

export type TrainingSessionFormInput = z.infer<
  typeof TrainingSessionFormSchema
>;
