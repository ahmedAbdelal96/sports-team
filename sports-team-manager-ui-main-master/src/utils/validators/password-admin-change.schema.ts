import { messages } from "@/config/messages";
import { z } from "zod";

export const passwordAdminChangeFormSchema = z
  .object({
    password: z.string().min(4, { message: messages.passwordRequired }),
    confirmedPassword: z
      .string()
      .min(4, { message: messages.passwordRequired }),
  })
  .refine((data) => data.password === data.confirmedPassword, {
    message: messages.passwordsDidNotMatch,
    path: ["confirmedPassword"],
  });

export type PasswordAdminChangeFormInput = z.infer<
  typeof passwordAdminChangeFormSchema
>;
