import { Camp } from "./camp";
import { FitnessSchedule } from "./fitness-schedule";
import { Match } from "./match";
import { Season } from "./season";
import { Team } from "./team";
import { TrainingSession } from "./training-session";
import { User } from "./user";

export type Injury = {
  id: string;
  user: User;
  team: Team;
  season: Season;
  fromDate: Date;
  toDate: Date;
  severity: string;
  injuryNumber: string;
  reason: string;
  treatmentDuration: string;
  treatmentCost: number;
  match: Match;
  trainingSession: TrainingSession;
  camp: Camp;
  fitnessSchedule: FitnessSchedule;
  documents: string[];
  createdAt: Date;
  updatedAt: Date;
};
