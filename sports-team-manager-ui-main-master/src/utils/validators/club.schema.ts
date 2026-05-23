import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const ClubFormSchema = z.object({
  logo: z.any().optional(),
  name: z.string().min(1, { message: messages.nameIsRequired }),
  arabicName: z.string().min(1, { message: messages.nameIsRequired }),
  country: z.any().optional(),
  location: z.string().optional().nullable(),
  arabicLocation: z.string().optional().nullable(),
  sportsIds: z.any().optional(),
});

// generate form types from zod validation schema
export type ClubFormInput = z.infer<typeof ClubFormSchema>;
