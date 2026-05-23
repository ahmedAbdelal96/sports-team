import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const InjuryFormSchema = z.object({
  reason: z.string().optional(),
  treatmentDuration: z
    .string()
    .min(1, { message: messages.treatmentDurationIsRequired }),
  treatmentCost: z.coerce
    .number()
    .min(0, { message: messages.minTreatmentCostIs0 }),
  fromDate: z.date({
    required_error: messages.fromDateIsRequired,
  }),
  toDate: z.date({
    required_error: messages.toDateIsRequired,
  }),
  severity: z.string().min(1, { message: messages.severityIsRequired }),
  injuryPlace: z.string().optional().nullable(),
  trainingSessionId: z.string().optional().nullable(),
  matchId: z.string().optional().nullable(),
  campId: z.string().optional().nullable(),
  fitnessScheduleId: z.string().optional().nullable(),
  documents: z.any().optional(),
  teamId: z.string().min(1, { message: messages.teamIsRequired }),
  userId: z.string().min(1, { message: messages.userIsRequired }),
});

// generate form types from zod validation schema
export type InjuryFormInput = z.infer<typeof InjuryFormSchema>;
