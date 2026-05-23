import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const MatchFormSchema = z.object({
  teamId: z.string().min(1, { message: messages.teamIsRequired }),
  name: z.string().optional().nullable(),
  arabicName: z.string().optional().nullable(),
  date: z.date({
    required_error: messages.matchDateIsRequired,
  }),
  hallId: z.string().optional(),
  matchLocation: z.string().optional().nullable(),
  leagueId: z.string().optional().nullable(),
  opponent: z.string().min(1, { message: messages.opponentIsRequired }),
  score: z.string().optional().nullable(),
  resultType: z.string().optional().nullable(),
  documents: z.any().optional().nullable(),
  mainPlayersIds: z.array(z.string()).optional().nullable(),
  subPlayersIds: z.array(z.string()).optional().nullable(),
  administrativesIds: z.array(z.string()).optional().nullable(),
});

// generate form types from zod validation schema
export type MatchFormInput = z.infer<typeof MatchFormSchema>;
