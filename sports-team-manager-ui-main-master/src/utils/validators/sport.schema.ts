import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const SportFormSchema = z.object({
  logo: z.any().optional(),
  name: z.string().min(1, { message: messages.nameIsRequired }),
  arabicName: z.string().optional(),
});

// generate form types from zod validation schema
export type SportFormInput = z.infer<typeof SportFormSchema>;
