import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const RoleFormSchema = z.object({
  name: z.string().min(1, { message: messages.nameIsRequired }),
  arabicName: z.string().min(1, { message: messages.nameIsRequired }),
  permissionsIds: z.array(z.string()).optional(),
});

// generate form types from zod validation schema
export type RoleFormInput = z.infer<typeof RoleFormSchema>;
