import { messages } from "@/config/messages";
import { z } from "zod";
import { validateEmail } from "./common-rules";

export const UserFormSchema = z.object({
  avatar: z.any().optional().nullable(),
  name: z.string().min(3, { message: messages.nameIsRequired }),
  arabicName: z.string().min(1, { message: messages.arabicNameIsRequired }),
  roleId: z.string().min(1, { message: messages.roleIsRequired }),
  email: validateEmail,
  civilNumber: z
    .string()
    .min(1, { message: messages.civilNumberIsRequired })
    .min(12, { message: messages.civilNumberLength }),
  phone: z.string().optional().nullable(),
  gender: z.string().min(1, { message: messages.genderIsRequired }),
  nationality: z.string().min(1, { message: messages.nationalityIsRequired }),
  birthDate: z.date({ required_error: messages.birthDateIsRequired }),
  teamsIds: z.array(z.string()).optional().nullable(),
});

export type UserFormInput = z.infer<typeof UserFormSchema>;
