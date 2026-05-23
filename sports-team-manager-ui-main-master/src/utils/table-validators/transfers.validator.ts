import * as z from "zod";

export const searchTransferParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  index: z.string().optional(),
  name: z.string().optional(),
  sport: z.string().optional(),
  club: z.string().optional(),
  team: z.string().optional(),
  operator: z.enum(["and", "or"]).optional(),
});
