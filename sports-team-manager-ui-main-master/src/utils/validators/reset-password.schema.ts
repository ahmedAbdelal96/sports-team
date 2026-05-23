import { validatePassword } from "@/utils/validators/common-rules";
import { z } from "zod";

// form zod validation schema
export const ResetPasswordSchema = z.object({
  newPassword: validatePassword,
});

// generate form types from zod validation schema
export type ResetPasswordFormInput = z.infer<typeof ResetPasswordSchema>;
