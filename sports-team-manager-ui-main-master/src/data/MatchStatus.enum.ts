export enum MatchStatus {
  SCHEDULED = "SCHEDULED",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
  POSTPONED = "POSTPONED",
}

export const MatchStatusLabels: Record<MatchStatus, string> = {
  [MatchStatus.SCHEDULED]: "Scheduled",
  [MatchStatus.IN_PROGRESS]: "In Progress",
  [MatchStatus.COMPLETED]: "Completed",
  [MatchStatus.CANCELLED]: "Cancelled",
  [MatchStatus.POSTPONED]: "Postponed",
};
