import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const CertificatesFormSchema = z.object({
  name: z.string().min(1, { message: messages.nameIsRequired }),
  userId: z.string().optional().nullable(),
  details: z.string().optional().nullable(),
  documents: z.any().optional().nullable(),
});
// generate form types from zod validation schema
export type CertificatesFormInput = z.infer<typeof CertificatesFormSchema>;
