import * as z from "zod";

export const searchTrainingSessionsParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  general: z.string().optional(),
  status: z.string().optional(),
  name: z.string().optional(),
  hall: z.string().optional(),
  season: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(["and", "or"]).optional(),
});
