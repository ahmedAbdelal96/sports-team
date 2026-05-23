import { z } from "zod";
import { messages } from "@/config/messages";

export const TransferFormSchema = z.object({
  availabilityStatus: z.string().min(1, { message: messages.passwordRequired }),
  healthStatus: z.string().min(1, { message: messages.passwordRequired }),
  suspensionStatus: z.string().min(1, { message: messages.passwordRequired }),
});

export type TransferFormInput = z.infer<typeof TransferFormSchema>;
