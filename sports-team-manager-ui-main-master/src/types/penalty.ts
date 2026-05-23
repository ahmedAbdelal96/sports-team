import { Match } from "./match";
import { Season } from "./season";
import { Team } from "./team";
import { User } from "./user";

export type Penalty = {
  id: string;

  user: User;

  team: Team;

  issuedBy: User;

  season: Season;

  penaltyType: string;

  penaltyNumber: string;

  playground: string;

  fromDate: Date;

  toDate: Date;

  fineAmount: number;

  reason: string;

  resolutionDate: Date;

  documents: string[];

  match: Match;

  createdAt: Date;

  updatedAt: Date;
};
