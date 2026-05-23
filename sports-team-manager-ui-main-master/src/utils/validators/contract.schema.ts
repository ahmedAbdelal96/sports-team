import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const ContractFormSchema = z.object({
  teamId: z.string().min(1, { message: messages.teamIsRequired }),
  userId: z.string().optional().nullable(),
  totalDues: z.coerce
    .number()
    .min(1, { message: messages.totalDuesIsRequired }),
  documents: z.any().optional().nullable(),
});
// generate form types from zod validation schema
export type ContractFormInput = z.infer<typeof ContractFormSchema>;
