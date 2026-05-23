import { Hall } from "./hall";
import { Injury } from "./injury";
import { Season } from "./season";
import { Team } from "./team";

export type TrainingSession = {
  id: string;
  team: Team;
  season: Season;
  hall: Hall;
  //TODO
  attendance: any[];
  //TODO
  injuries: Injury[];
  startDate: Date;
  endDate: Date;
  name: string;
  description: string;
  duration: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
};
