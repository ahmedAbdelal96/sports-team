import { z } from "zod";
import { messages } from "@/config/messages";

// form zod validation schema
export const SeasonFormSchema = z.object({
  name: z.string().min(1, { message: messages.nameIsRequired }),
  startDate: z.date().refine((value) => value != null, "Please select a date"),
  endDate: z.date().refine((value) => value != null, "Please select a date"),
});

// generate form types from zod validation schema
export type SeasonFormInput = z.infer<typeof SeasonFormSchema>;
