import { Season } from "./season";
import { Team } from "./team";

export type TimeTable = {
  id: string;
  team: Team;
  season: Season;
  name: string;
  description: string;
  startDate: Date;
  documents: string[];
  createdAt: Date;
  updatedAt: Date;
};
