import { z } from "zod";
import { messages } from "@/config/messages";
import { title } from "process";

// form zod validation schema
export const AnnouncementFormSchema = z.object({
  title: z.string().min(1, { message: messages.nameIsRequired }),
  type: z.string().optional(),
  body: z.string().optional(),
  topic: z.string().optional(),
  FCMToken: z.string().optional(),
});

// generate form types from zod validation schema
export type AnnouncementFormInput = z.infer<typeof AnnouncementFormSchema>;
