import { z } from "zod";
import { messages } from "@/config/messages";
import {
  validateNewPassword,
  validateConfirmPassword,
} from "@/utils/validators/common-rules";

export const passwordFormSchema = z
  .object({
    password: z.string().min(1, { message: messages.passwordRequired }),
    newPassword: validateNewPassword,
    confirmedPassword: validateConfirmPassword,
  })
  .refine((data) => data.newPassword === data.confirmedPassword, {
    message: messages.passwordsDidNotMatch,
    path: ["confirmedPassword"],
  });

export type PasswordFormInput = z.infer<typeof passwordFormSchema>;
