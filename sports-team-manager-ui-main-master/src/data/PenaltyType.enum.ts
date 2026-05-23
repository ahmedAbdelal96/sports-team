export enum PenaltyType {
  SUSPENSIONS = "SUSPENSIONS",
  WARNING = "WARNING",
  FINES = "FINES",
}

export const PenaltyTypeLabels: Record<PenaltyType, string> = {
  [PenaltyType.SUSPENSIONS]: "Suspensions",
  [PenaltyType.WARNING]: "Warning",
  [PenaltyType.FINES]: "Fines",
};
