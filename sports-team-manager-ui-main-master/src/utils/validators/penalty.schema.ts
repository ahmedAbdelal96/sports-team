import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const PenaltyFormSchema = z.object({
  teamId: z.string().min(1, { message: messages.teamIsRequired }),
  userId: z.string().min(1, { message: messages.userIsRequired }),
  penaltyType: z.string().min(1, { message: messages.penaltyTypeIsRequired }),
  reason: z.string().min(1, { message: messages.reasonIsRequired }),
  resolutionDate: z.date({ required_error: messages.resolutionDateIsRequired }),
  playground: z.string().min(1, { message: messages.playgroundIsRequired }),
  matchId: z.string().optional().nullable(),
  fromDate: z.any().optional().nullable(),
  toDate: z.any().optional().nullable(),
  fineAmount: z.coerce.number().optional().nullable(),
  documents: z.any().optional().nullable(),
});
// generate form types from zod validation schema
export type PenaltyFormInput = z.infer<typeof PenaltyFormSchema>;
