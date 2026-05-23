import { Camp } from "./camp";
import { FitnessSchedule } from "./fitness-schedule";
import { Injury } from "./injury";
import { Match } from "./match";
import { Penalty } from "./penalty";
import { Regulation } from "./regulation";
import { TimeTable } from "./time-table";
import { TrainingSession } from "./training-session";

export type Season = {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  // TODO: add the types of the relations
  attendances: any[];
  penalties: Penalty[];
  trainingSessions: TrainingSession[];
  timeTables: TimeTable[];
  injuries: Injury[];
  camps: Camp[];
  regulations: Regulation[];
  fitnessSchedules: FitnessSchedule[];
  matches: Match[];
  createdAt?: Date;
  updatedAt?: Date;
};
