import { Injury } from "./injury";
import { Season } from "./season";
import { Team } from "./team";
import { User } from "./user";

export type FitnessSchedule = {
  id: string;
  name: string;
  description: string;
  user: User;
  team: Team;
  season: Season;
  startDate: Date;
  endDate: Date;
  weekDays: string[];
  documents: string[];
  injuries: Injury[];
  createdAt: Date;
  updatedAt: Date;
};
