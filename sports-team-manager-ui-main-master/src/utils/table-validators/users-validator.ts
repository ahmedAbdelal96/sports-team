import * as z from "zod";

export const searchUserParamsSchema = z.object({
  page: z.coerce.number().default(1),
  per_page: z.coerce.number().default(10),
  sort: z.string().optional(),
  general: z.string().optional(),
  name: z.string().optional(),
  email: z.string().optional(),
  role: z.string().optional(),
  phone: z.string().optional(),
  civilNumber: z.string().optional(),
  gender: z.string().optional(),
  teamId: z.string().optional(),
  operator: z.enum(["and", "or"]).optional(),
});
