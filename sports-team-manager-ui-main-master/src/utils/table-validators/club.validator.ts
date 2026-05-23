import * as z from "zod";

export const searchClubParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  index: z.string().optional(),
  name: z.string().optional(),
  country: z.string().optional(),
  location: z.string().optional(),
  operator: z.enum(["and", "or"]).optional(),
});
