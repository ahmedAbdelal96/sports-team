import { z } from "zod";

export const ProfileFormSchema = z.object({
  passportNumber: z.string().optional().nullable(),
  address: z.string().optional().nullable(),
  arabicAddress: z.string().optional().nullable(),
  civilNumberExpireDate: z.date().optional().nullable(),
  passportNumberStartDate: z.date().optional().nullable(),
  passportNumberExpireDate: z.date().optional().nullable(),
  tall: z.string().optional().nullable(),
  weight: z.string().optional().nullable(),
  tshirtNumber: z.string().optional().nullable(),
  position: z.string().optional().nullable(),
  birthLocation: z.string().optional().nullable(),
  playerStatus: z
    .enum(["AMATEUR", "PROFESSIONAL", "LOAN"])
    .optional()
    .nullable(),
  dateLoanedFromClub: z.date().optional().nullable(),
  dateLoanedToClub: z.date().optional().nullable(),
  loanStartDate: z.date().optional().nullable(),
  loanEndDate: z.date().optional().nullable(),
  loanedToClub: z.string().optional().nullable(),
  loanedFromClub: z.string().optional().nullable(),
  clubJoinDate: z.date().optional().nullable(),
  previousClub: z.string().optional().nullable(),
  leftOrRight: z.string().optional().nullable(),
  civilNumberFiles: z.any().optional().nullable(),
  loanContractFiles: z.any().optional().nullable(),
  birthCertificateFiles: z.any().optional().nullable(),
  passportFiles: z.any().optional().nullable(),
});

export type ProfileFormInput = z.infer<typeof ProfileFormSchema>;
