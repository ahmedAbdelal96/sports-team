import * as z from "zod";

export const searchPenaltyParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  index: z.string().optional(),
  reason: z.string().optional(),
  penaltyDetails: z.string().optional(),
  season: z.string().optional(),
  typeId: z.string().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  operator: z.enum(["and", "or"]).optional(),
});
