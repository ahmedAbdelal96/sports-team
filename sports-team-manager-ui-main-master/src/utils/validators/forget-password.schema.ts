import { validateEmail } from "@/utils/validators/common-rules";
import { z } from "zod";

// form zod validation schema
export const ForgotPasswordSchema = z.object({
  email: validateEmail,
});

// generate form types from zod validation schema
export type ForgotPasswordFormInput = z.infer<typeof ForgotPasswordSchema>;
