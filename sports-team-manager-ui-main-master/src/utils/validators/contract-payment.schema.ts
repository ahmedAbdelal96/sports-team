import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const ContractPaymentFormSchema = z.object({
  contractId: z.string().min(1, { message: messages.contractIsRequired }),
  dateOfReceipt: z.date({
    required_error: messages.dateOfReceiptIsRequired,
  }),
  paymentDate: z.date({
    required_error: messages.paymentDateIsRequired,
  }),
  amount: z.coerce.number().min(1, { message: messages.amountIsRequired }),
  documents: z.any().optional().nullable(),
  description: z.string().optional().nullable(),
});
// generate form types from zod validation schema
export type ContractPaymentFormInput = z.infer<
  typeof ContractPaymentFormSchema
>;
