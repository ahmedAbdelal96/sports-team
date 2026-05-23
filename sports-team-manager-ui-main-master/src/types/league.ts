import { Match } from "./match";
import { Season } from "./season";
import { Team } from "./team";

export type League = {
  id: string;
  team: Team;
  matches: Match[];
  location: string;
  season: Season;
  name: string;
  arabicName: string;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  updatedAt: Date;
};
