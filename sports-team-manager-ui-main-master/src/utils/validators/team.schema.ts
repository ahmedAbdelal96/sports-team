import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const TeamFormSchema = z.object({
  logo: z.any().optional(),
  name: z.string().min(1, { message: messages.nameIsRequired }),
  arabicName: z.string().min(1, { message: messages.arabicNameIsRequired }),
  clubId: z.coerce.string().min(1, { message: messages.clubIsRequired }),
  sportId: z.coerce.string().min(1, { message: messages.sportIsRequired }),
  subscriptionStart: z.date({
    required_error: messages.subscriptionStartIsRequired,
  }),
  subscriptionEnd: z.date({
    required_error: messages.subscriptionEndIsRequired,
  }),
});

// generate form types from zod validation schema
export type TeamFormInput = z.infer<typeof TeamFormSchema>;
