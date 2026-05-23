import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const RegulationFormSchema = z.object({
  name: z.string().min(1, { message: messages.nameIsRequired }),
  description: z.string().min(1, { message: messages.descriptionIsRequired }),
  teamId: z.string().min(1, { message: messages.teamIsRequired }),
  documents: z.any().optional(),
});

// generate form types from zod validation schema
export type RegulationFormInput = z.infer<typeof RegulationFormSchema>;
