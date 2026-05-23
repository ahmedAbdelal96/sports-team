import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const LoginFormSchema = z.object({
  userName: z.string().min(1, { message: messages.CredentialsIsRequired }),
  password: z.string().min(1, { message: messages.passwordRequired }),
});

// generate form types from zod validation schema
export type LoginFormInput = z.infer<typeof LoginFormSchema>;
