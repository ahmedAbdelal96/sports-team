import { Camp } from "./camp";
import { Club } from "./club";
import { Contract } from "./contract";
import { FitnessSchedule } from "./fitness-schedule";
import { League } from "./league";
import { Match } from "./match";
import { Regulation } from "./regulation";
import { Role } from "./role";
import { Sport } from "./sport";
import { TimeTable } from "./time-table";
import { TrainingSession } from "./training-session";
import { User } from "./user";

//TODO: add types
export type Team = {
  id: string;
  name: string;
  arabicName: string;
  logo?: string;
  subscriptionStart: Date;
  subscriptionEnd: Date;
  users?: User[];
  sport?: Sport;
  club?: Club;
  trainingSessions: TrainingSession[];
  camps: Camp[];
  timeTables: TimeTable[];
  regulations: Regulation[];
  fitnessSchedules: FitnessSchedule[];
  matches: Match[];
  contracts: Contract[];
  leagues: League[];
  roles: Role[];
  createdAt?: Date;
  updatedAt?: Date;
};
