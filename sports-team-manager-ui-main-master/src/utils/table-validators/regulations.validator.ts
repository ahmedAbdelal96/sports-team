import * as z from "zod";

export const searchRegulationsParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  name: z.string().optional(),
  team: z.string().optional(),
  season: z.string().optional(),
  operator: z.enum(["and", "or"]).optional(),
});
