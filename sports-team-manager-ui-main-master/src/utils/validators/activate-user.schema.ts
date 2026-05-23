import { messages } from "@/config/messages";
import { validateNewPassword } from "@/utils/validators/common-rules";
import { z } from "zod";

export const ActivateUserFormSchema = z
  .object({
    password: z.string().min(1, { message: messages.passwordRequired }),
    confirmPassword: z.string().min(1, { message: messages.passwordRequired }),
    newPassword: validateNewPassword,
  })
  .refine((data) => data.confirmPassword === data.newPassword, {
    message: messages.passwordsDoNotMatch,
    path: ["confirmPassword"],
  });

// generate form types from zod validation schema
export type ActivateUserFormInput = z.infer<typeof ActivateUserFormSchema>;
